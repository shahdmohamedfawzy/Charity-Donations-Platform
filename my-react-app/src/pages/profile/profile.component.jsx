import React, { useState } from 'react';
import FormPanel from '../components/layout/FormPanel';
import ChangePasswordForm from '../components/profile/ChangePasswordForm';
import EditableFields from '../components/profile/EditableFields';
import { SolidButton } from '../components/common/Buttons';
import { PROFILE_FIELDS } from '../data/profiles';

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
