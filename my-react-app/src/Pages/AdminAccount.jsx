import React from 'react';
import FormPanel from '../components/layout/FormPanel';
import ChangePasswordForm from '../components/profile/ChangePasswordForm';

export default function AdminAccount() {
  return (
    <FormPanel title="Username: Admin@gmail.com" width={420}>
      <ChangePasswordForm />
    </FormPanel>
  );
}
