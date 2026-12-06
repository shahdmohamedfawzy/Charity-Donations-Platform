import React, { useState } from 'react';
import { Button } from '@mui/material';
import UploadButton from '../../../shared/upload-button/upload-button.component';
import { BaseDialog } from '../../../shared/dialogs/dialogs.component';
import './volunteer-details.component.css';

// The extra questions for each volunteer role
const SECTIONS = {
  teacher: {
    title: 'Subject and Class Selection for Teaching:',
    fields: [
      { placeholder: 'Subject' },
      { placeholder: 'Another Subject' },
      { placeholder: 'Available pro-bono Cases', type: 'number' },
    ],
  },
  doctor: {
    title: 'Clinic Location Specification:',
    fields: [
      { placeholder: 'Clinic Address' },
      { placeholder: 'Clinic Area' },
      { placeholder: 'Clinic Governorate' },
      { placeholder: 'Enter specialty' },
      { placeholder: 'Available pro-bono Cases', type: 'number' },
    ],
  },
};

export default function VolunteerDetails({ role }) {
  const [open, setOpen] = useState(false);
  const section = SECTIONS[role];
  if (!section) return null;

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>Add More Details</Button>
      {open && (
        <BaseDialog title="More Details" closeLabel="Save Details" maxWidth="sm" onClose={() => setOpen(false)}>
          <div className="volunteer-details">
            <p>Document Upload for Donor Verification:</p>
            <UploadButton />
            <p>{section.title}</p>
            {section.fields.map(({ placeholder, type = 'text' }) => (
              <input key={placeholder} type={type} placeholder={placeholder} aria-label={placeholder} />
            ))}
          </div>
        </BaseDialog>
      )}
    </>
  );
}
