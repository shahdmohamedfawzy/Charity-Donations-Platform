import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { PillButton } from '../buttons/buttons.component';
import DetailLines from '../detail-lines/detail-lines.component';
import EmptyView from '../empty-view/empty-view.component';
import ItemCard from '../item-card/item-card.component';
import PostDetailsDialog from '../post-details-dialog/post-details-dialog.component';
import { formatQuantity, POST_TYPES } from '../../models/post-types.model';

const getSummary = (post, showProgress) => {
  const { label, isVolunteering } = POST_TYPES[post.kind];
  if (!showProgress) return [['Category', label], ['Requested Quantity', formatQuantity(post)]];
  return isVolunteering
    ? [['Category', label], ['Number of Volunteers', post.donated]]
    : [['Category', label], ['Requested Quantity', formatQuantity(post)], ['Donated Quantity', post.donated]];
};

// Cards for a list of posts. `renderActions(post)` adds buttons after "View Post Details".
export default function PostGrid({ posts, renderActions, onSave, showProgress = true, showVolunteer = false }) {
  const [selectedId, setSelectedId] = useState(null);
  const selected = posts.find(({ id }) => id === selectedId);

  if (posts.length === 0) return <EmptyView />;

  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={3}>
        {posts.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <ItemCard
              image={post.image}
              title={`Post ID: ${post.id}`}
              imageHeight={240}
              actions={
                <>
                  <PillButton onClick={() => setSelectedId(post.id)}>View Post Details</PillButton>
                  {renderActions && renderActions(post)}
                </>
              }
            >
              <DetailLines details={getSummary(post, showProgress)} />
            </ItemCard>
          </Grid>
        ))}
      </Grid>
      {selected && (
        <PostDetailsDialog post={selected} onSave={onSave} showVolunteer={showVolunteer} onClose={() => setSelectedId(null)} />
      )}
    </Box>
  );
}
