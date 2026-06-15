const DEFAULT_STATUS = 'baru';

export default {
  beforeCreate(event) {
    const data = event.params?.data;

    if (!data) {
      return;
    }

    data.inquiryStatus = DEFAULT_STATUS;
  },
};
