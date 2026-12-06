import React, { useState } from 'react';
import { Alert, MenuItem, Stack, TextField } from '@mui/material';
import { SolidButton } from '../../shared/buttons/buttons.component';
import UploadButton from '../../shared/upload-button/upload-button.component';
import { SuccessDialog } from '../../shared/dialogs/dialogs.component';
import FormPanel from '../../shared/form-panel/form-panel.component';
import PostFields from '../../shared/post-fields/post-fields.component';
import { isInvalid, POST_CATEGORIES, POST_TYPES } from '../../models/post-types.model';

export default function CreatePost() {
  const [category, setCategory] = useState('');
  const [kind, setKind] = useState('');
  const [values, setValues] = useState({});
  const [showErrors, setShowErrors] = useState(false);
  const [posted, setPosted] = useState(false);

  const kinds = POST_CATEGORIES[category] || [];
  const postType = POST_TYPES[kind];

  const chooseKind = (newKind) => {
    setKind(newKind);
    setValues({});
    setShowErrors(false);
  };

  const chooseCategory = (newCategory) => {
    const newKinds = POST_CATEGORIES[newCategory] || [];
    setCategory(newCategory);
    chooseKind(newKinds.length === 1 ? newKinds[0] : '');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const incomplete = !postType || postType.fields.some((field) => isInvalid(field, values[field.key]));
    setShowErrors(incomplete);
    if (!incomplete) setPosted(true);
  };

  const handleClose = () => {
    setPosted(false);
    chooseCategory('');
  };

  return (
    <FormPanel title="Create Post" width={500}>
      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          <TextField select color="warning" label="Choose a category for your request" value={category} onChange={(event) => chooseCategory(event.target.value)}>
            {Object.keys(POST_CATEGORIES).map((name) => <MenuItem key={name} value={name}>{name}</MenuItem>)}
          </TextField>
          {kinds.length > 1 && (
            <TextField select color="warning" label="What do you need?" value={kind} error={showErrors && !kind} onChange={(event) => chooseKind(event.target.value)}>
              {kinds.map((option) => <MenuItem key={option} value={option}>{POST_TYPES[option].label}</MenuItem>)}
            </TextField>
          )}
          {postType && (
            <PostFields
              fields={postType.fields}
              values={values}
              showErrors={showErrors}
              onChange={(key, value) => setValues({ ...values, [key]: value })}
            />
          )}
          {postType && postType.hasPicture && <UploadButton key={kind} label="Upload picture" />}
          {showErrors && (
            <Alert severity="error">Please fill in all the fields before posting. Numbers must be more than 0.</Alert>
          )}
          {category && <SolidButton type="submit">Post</SolidButton>}
        </Stack>
      </form>
      {posted && <SuccessDialog title="Post sent successfully" message="Awaiting Admin Approval" onClose={handleClose} />}
    </FormPanel>
  );
}
