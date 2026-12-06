import React, { useState } from 'react';
import FormPanel from '../../shared/form-panel/form-panel.component';
import ChangePasswordForm from '../../shared/change-password-form/change-password-form.component';
import EditableFields from '../../shared/editable-fields/editable-fields.component';
import { SolidButton } from '../../shared/buttons/buttons.component';
import { PROFILE_FIELDS } from '../../data/profiles';

// Keeps edits while moving between pages. They reset when the site is reloaded.
const savedEdits = {};

// `type` is a key of PROFILE_FIELDS.
export default function Profile({ type }) {
  const fields = PROFILE_FIELDS[type];
  const [values, setValues] = useState(() => ({
    ...Object.fromEntries(fields.map(({ key, value }) => [key, value])),
    ...savedEdits[type],
  }));
  const [changingPassword, setChangingPassword] = useState(false);

  const handleSave = (key, value) => {
    savedEdits[type] = { ...savedEdits[type], [key]: value };
    setValues({ ...values, [key]: value });
  };

  return (
    <FormPanel title="Account Details">
      <EditableFields fields={fields} values={values} onSave={handleSave} />
      {changingPassword && <ChangePasswordForm />}
      <SolidButton sx={{ marginTop: 2 }} onClick={() => setChangingPassword(!changingPassword)}>
        {changingPassword ? 'Back' : 'Change Password'}
      </SolidButton>
    </FormPanel>
  );
}
