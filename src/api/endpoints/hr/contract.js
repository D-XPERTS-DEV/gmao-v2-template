import base from '../urlBase';

export default {
  getAll: `${base.API_HR}/contracts?mode=list`,
  requirements: `${base.API_HR}/contracts/requirements`,
  find: (id, mode = 'edit') => `${base.API_HR}/contracts/${id}?mode=${mode}`,
  create: `${base.API_HR}/contracts`,
  createForEmployee: (employeeId) => `${base.API_HR}/employees/${employeeId}/contracts`,
  update: (id) => `${base.API_HR}/contracts/${id}`,
  destroy: `${base.API_HR}/contracts/destroy`,
};
