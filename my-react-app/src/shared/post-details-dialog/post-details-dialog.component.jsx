import React, { useState } from 'react';
import { Divider, Typography } from '@mui/material';
import { SolidButton } from '../common/Buttons';
import DetailLines from '../common/DetailLines';
import { BaseDialog } from '../dialogs';
import PostFields from './PostFields';
import { getPostDetails, isInvalid, POST_TYPES } from './postTypes';

// Shows a post. Pass onSave to allow editing, or showVolunteer to include who took it.
export default function PostDetailsDialog({ post, onSave, showVolunteer = false, onClose }) {
  const [draft, setDraft] = useState(null);
  const { fields } = POST_TYPES[post.kind];
  const volunteer = showVolunteer && post.volunteer;

  // Blank fields, and numbers that are not more than 0, keep their previous value
  const save = () => {
    const changes = fields
      .filter((field) => !isInvalid(field, draft[field.key]))
      .map(({ key, type }) => [key, type === 'number' ? Number(draft[key]) : draft[key]]);
    onSave({ ...post, ...Object.fromEntries(changes) });
    setDraft(null);
  };

  const editButton = draft
    ? <SolidButton onClick={save}>Done</SolidButton>
    : <SolidButton onClick={() => setDraft({ ...post })}>Edit Data</SolidButton>;

  return (
    <BaseDialog title={`Post ${post.id}`} onClose={onClose} actions={onSave && editButton}>
      {draft ? (
        <PostFields fields={fields} values={draft} onChange={(key, value) => setDraft({ ...draft, [key]: value })} />
      ) : (
        <DetailLines details={getPostDetails(post)} />
      )}
      {volunteer && (
        <>
          <Divider sx={{ margin: '16px 0' }} />
          <Typography variant="h6" gutterBottom>{volunteer.title}</Typography>
          <DetailLines details={volunteer.details} />
        </>
      )}
    </BaseDialog>
  );
}
