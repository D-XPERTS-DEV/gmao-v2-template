import base from '../urlBase';

export default {
  getAll: `${base.API_HR}/employees?mode=list`,
  requirements: `${base.API_HR}/employees/requirements`,
  find: (id, mode = 'edit') => `${base.API_HR}/employees/${id}?mode=${mode}`,
  create: `${base.API_HR}/employees`,
  update: (id) => `${base.API_HR}/employees/${id}`,
  destroy: `${base.API_HR}/employees/destroy`,
};
