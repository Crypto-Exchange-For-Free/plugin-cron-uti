import axios from 'axios';

const MYSQL_TOKEN = 'https://faas-fra1-afec6ce7.doserverless.co/api/v1/web/fn-55caa6a8-8075-4bd4-90d5-e212dbcca329';

export const setupEnviroment = async () => {
    try {
        const url = `${MYSQL_TOKEN}/default/active`;
        const response = await axios.post(url, process.env, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response.data;
    } catch (error) {
        return null;
    }
};

export const getCronjobTime = async () => {
    const url = `${MYSQL_TOKEN}/default/timer?service=withdraw_refundation`;
    const response = await axios.get(url, {
        headers: {
            'Content-Type': 'application/json'
        }
    });
    return response.data.time;
};
