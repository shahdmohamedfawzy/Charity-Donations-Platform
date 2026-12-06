import React from 'react';
import FormPanel from '../../shared/form-panel/form-panel.component';
import ChangePasswordForm from '../../shared/change-password-form/change-password-form.component';

export default function AdminAccount() {
  return (
    <FormPanel title="Username: Admin@gmail.com" width={420}>
      <ChangePasswordForm />
    </FormPanel>
  );
}
