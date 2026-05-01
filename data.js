// Wildlife Monitoring System — Dataset

const WMS = {

  sensors: [
    { id: 'S-001', location: 'NORTHGATE',            mode: 'ON'  },
    { id: 'S-002', location: '45.457487; 45.543678',  mode: 'OFF' },
    { id: 'S-003', location: '54.546577; 56.676990',  mode: 'ON'  },
    { id: 'S-004', location: 'SOUTHGATE',             mode: 'OFF' },
    { id: 'S-005', location: '23.124500; 78.453200',  mode: 'ON'  },
  ],

  monitoring: [
    { sensor: 'S-001', time: '08:52 AM', activity: 'DEER CALLING'  },
    { sensor: 'S-002', time: '09:00 AM', activity: 'POACHING'       },
    { sensor: 'S-003', time: '07:53 AM', activity: 'HUMAN SOUNDS'   },
    { sensor: 'S-004', time: '06:00 PM', activity: 'ELEPHANT NOISE' },
    { sensor: 'S-005', time: '03:14 PM', activity: 'VEHICLE NOISE'  },
    { sensor: 'S-001', time: '11:30 AM', activity: 'TIGER ROAR'     },
    { sensor: 'S-003', time: '02:45 PM', activity: 'CHAINSAW'       },
    { sensor: 'S-005', time: '05:20 PM', activity: 'BIRD CHIRPING'  },
  ],

  alerts: [
    { sensor: 'S-001', date: '16/02/26', location: '56.46666; 56.87376', threat: 'GUNSHOT',        severity: 'HIGH'   },
    { sensor: 'S-002', date: '16/02/26', location: '44.45544; 45.46556', threat: 'POACHING',       severity: 'MEDIUM' },
    { sensor: 'S-003', date: '15/02/26', location: '23.47346; 34.85784', threat: 'UNAUTH. ACCESS', severity: 'LOW'    },
    { sensor: 'S-004', date: '14/02/26', location: '46.63476; 44.85746', threat: 'GUNSHOT',        severity: 'HIGH'   },
    { sensor: 'S-005', date: '12/02/26', location: '23.12450; 78.45320', threat: 'VEHICLE NOISE',  severity: 'MEDIUM' },
    { sensor: 'S-001', date: '10/02/26', location: '56.46666; 56.87376', threat: 'CHAINSAW',       severity: 'HIGH'   },
    { sensor: 'S-003', date: '08/02/26', location: '54.54657; 56.67699', threat: 'POACHING',       severity: 'HIGH'   },
  ],

  chart: {
    labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
    data:   [12, 18, 22, 26, 35, 37]
  }

};