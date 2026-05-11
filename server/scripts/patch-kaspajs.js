// Patches the bundled kaspajs proto files so they work with the latest
// rusty-kaspa, which renamed GetVirtualSelectedParentBlueScore* to
// GetSinkBlueScore* and added the new SinkBlueScoreChanged notification.
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const protoDir = path.join(__dirname, '..', 'node_modules', 'kaspajs', 'protos');
const messagesProto = path.join(protoDir, 'messages.proto');
const rpcProto = path.join(protoDir, 'rpc.proto');

if (!fs.existsSync(messagesProto) || !fs.existsSync(rpcProto)) {
  console.log('[patch-kaspajs] kaspajs protos not found, skipping');
  process.exit(0);
}

let messages = fs.readFileSync(messagesProto, 'utf8');
let rpc = fs.readFileSync(rpcProto, 'utf8');

if (!messages.includes('getSinkBlueScoreRequest')) {
  // Field numbers above 1100 are unused by the bundled proto; pick a safe range.
  const inject =
    '        GetSinkBlueScoreRequestMessage getSinkBlueScoreRequest = 1180;\n' +
    '        GetSinkBlueScoreResponseMessage getSinkBlueScoreResponse = 1181;\n' +
    '        NotifySinkBlueScoreChangedRequestMessage notifySinkBlueScoreChangedRequest = 1182;\n' +
    '        NotifySinkBlueScoreChangedResponseMessage notifySinkBlueScoreChangedResponse = 1183;\n' +
    '        SinkBlueScoreChangedNotificationMessage sinkBlueScoreChangedNotification = 1184;\n';
  const anchor = /([ \t]*VirtualSelectedParentBlueScoreChangedNotificationMessage[^\n]*\n)/;
  if (!anchor.test(messages)) {
    console.error('[patch-kaspajs] could not find anchor in messages.proto');
    process.exit(1);
  }
  messages = messages.replace(anchor, `$1${inject}`);
  fs.writeFileSync(messagesProto, messages);
  console.log('[patch-kaspajs] messages.proto patched with GetSinkBlueScore messages');
}

if (!rpc.includes('GetSinkBlueScoreRequestMessage')) {
  rpc += '\n// Added for rusty-kaspa compatibility (replaces GetVirtualSelectedParentBlueScore).\n' +
    'message GetSinkBlueScoreRequestMessage {}\n' +
    'message GetSinkBlueScoreResponseMessage {\n' +
    '  uint64 blueScore = 1;\n' +
    '  RPCError error = 1000;\n' +
    '}\n' +
    'message NotifySinkBlueScoreChangedRequestMessage {}\n' +
    'message NotifySinkBlueScoreChangedResponseMessage {\n' +
    '  RPCError error = 1000;\n' +
    '}\n' +
    'message SinkBlueScoreChangedNotificationMessage {\n' +
    '  uint64 sinkBlueScore = 1;\n' +
    '}\n';
  fs.writeFileSync(rpcProto, rpc);
  console.log('[patch-kaspajs] rpc.proto patched with GetSinkBlueScore messages');
}
