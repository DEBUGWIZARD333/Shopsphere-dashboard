const bcrypt = require('bcryptjs');
const hash = '$2a$10$VKzHqzs2mbOq5VX09CVGMecpWlS20mHOlcqW73sV41vo7AFesfoUi';
const plain = 'Admin@123';

bcrypt.compare(plain, hash).then(result => {
  console.log('Match:', result);
}).catch(err => console.error(err));
