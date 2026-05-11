import React from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import InfoTable from './InfoTable';
import BigNumber from 'bignumber.js';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import {dataChange, getNodeNetwork} from '../KaspaAPI.js';
import {numberFormatter} from '../index.js';
/**
 * @return {JSX.Element}
 * @constructor
 */
export default function InfoGrid() {
  const [nodeData, setNodeData] = React.useState([{}]);
  const [networkData, setNetworkData] = React.useState([{}]);
  const [hardwareData, setHardwareData] = React.useState([{}]);
  React.useEffect(() => {
    /**
     * Simple run function because useEffect doesn't like async
     * @return {void}
     */
    async function run() {
      // Get network
      dataChange.on('nodeDataChange', (data) => {
        const syncRPCIcon = data.isSyncedRPC ?
            <CheckRoundedIcon /> : <CloseRoundedIcon />;
        const syncTimestampIcon = data.isSyncedTimestamp ?
            <CheckRoundedIcon /> : <CloseRoundedIcon />;
        setNodeData([
          {
            'name': 'ノードバージョン',
            'value': data.version,
          },
          {
            'name': '同期状態 (gRPCによる)',
            'value': syncRPCIcon,
          },
          {
            'name': '同期状態 (ブロックタイムスタンプによる)',
            'value': syncTimestampIcon,
          },
        ]);
        // Set network data
        setNetworkData([
          {
            'name': 'ネットワーク',
            'value': currentNetwork,
          },
          {
            'name': '難易度',
            'value': numberFormatter.format(data.difficulty),
          },
          {
            'name': 'ハッシュレート',
            'value': numberFormatter.format(
                new BigNumber(data.hashRate).shiftedBy(-12).toFixed(2),
            ) + ' TH/s',
          },
          {
            'name': 'メモリプールサイズ',
            'value': numberFormatter.format(data.mempoolSize),
          },
          {
            'name': 'ブルースコア',
            'value': numberFormatter.format(data.blueScore),
          },
        ]);
      });
      dataChange.on('hardwareDataChange', (data) => {
        console.log('hw data changed');
        setHardwareData([
          {
            'name': 'ホスト名',
            'value': data.hostname,
          },
          {
            'name': 'ロケーション',
            'value': data.location,
          },
          {
            'name': 'CPUモデル',
            'value': data.cpuModel,
          },
          {
            'name': 'CPUスレッド数',
            'value': data.cpuThreads,
          },
          {
            'name': 'メモリ',
            // eslint-disable-next-line max-len
            'value': `${numberFormatter.format(data.freeRam)} / ${numberFormatter.format(data.totalRam)} MB`,
          },
          {
            'name': '負荷',
            'value': data.load,
          },
          {
            'name': 'ノードサイズ',
            'value': data.nodeSize ? `${new BigNumber(data.nodeSize)
                .shiftedBy(-9)
                .toFixed(2)} GB` : 'N/A',
          },
        ]);
      });
      const currentNetwork = await getNodeNetwork();
    }
    run();
  }, []);
  // Three rows of info tables
  return (
    <Container
      sx={{mt: 2, mb: 2}}>
      <Grid
        container
        spacing={3}
        justifyContent='center'
        columns={{xs: 1, sm: 1, md: 1, lg: 5, xl: 9.2}}
        sx={{minWidth: 1}}>
        <Grid item xs={1} md={1} lg={3}>
          <Typography variant="h3" sx={{fontWeight: 800, mb: 3}}>
            ノード情報
          </Typography>
          <InfoTable data={nodeData}/>
        </Grid>
        <Grid item xs={1} md={1} lg={3.2}>
          <Typography variant="h3" sx={{fontWeight: 800, mb: 3}}>
            ネットワーク
          </Typography>
          <InfoTable data={networkData}/>
        </Grid>
        <Grid item xs={1} md={1} lg={3}>
          <Typography variant="h3" sx={{fontWeight: 800, mb: 3}}>
            ハードウェア
          </Typography>
          <InfoTable data={hardwareData}/>
        </Grid>
      </Grid>
    </Container>
  );
}
