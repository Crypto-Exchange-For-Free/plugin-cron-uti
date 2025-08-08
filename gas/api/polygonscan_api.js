const POLYGON_SCAN_API = 'https://api.polygonscan.com/api';
const MY_API_KEY_TOKEN = 'NG35NGNB7TCNKZ3S4CP4I2MWD892ZPDEY6';

exports.gasOracle = () => {
    return `${POLYGON_SCAN_API}?module=gastracker&action=gasoracle&apikey=${MY_API_KEY_TOKEN}`;
}


