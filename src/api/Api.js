import axios from 'axios';

const api = axios.create({
  baseURL: 'https://volleyball-rota-be-cndgbjdjh7cthuad.westeurope-01.azurewebsites.net',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getSelection = async (path, logger) => {
  try {
    const req = await api.get('/selection', {
      params: {
        path
      },
    });

    if (req.status === 200) {
      logger.info('get selection fetched ok:', req.status);
      return Promise.resolve(req.data);
    } else {
      logger.error('error code for get selection:', req.status);
      return Promise.reject([])
    }
  } catch (error) {
    logger.error('error in getSelection:', error);
    return Promise.reject([]);
  }
}

export const getAnimationData = async (path, logger) => {
  try {
    const req = await api.get('/file', {
      params: {
        path
      },
    });

    if (req.status === 200) {
      logger.info('get animation data fetched ok:', req.status);
      return Promise.resolve(req.data);
    } else {
      logger.error('error code for get animation data:', req.status);
      return Promise.reject({});
    }
  } catch (error) {
    logger.error('error in getAnimationData:', error);
    return Promise.reject({});
  }
}
