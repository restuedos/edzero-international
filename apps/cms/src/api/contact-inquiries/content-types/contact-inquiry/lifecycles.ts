const DEFAULT_STATUS = 'baru';

export default {
  beforeCreate(event) {
    const data = event.params?.data;

    if (!data) {
      return;
    }

    if (data.status === undefined || data.status === null || data.status === '') {
      data.status = DEFAULT_STATUS;
    }
  },
};
