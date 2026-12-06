import React, { useState } from 'react';
import { PillButton } from '../../shared/buttons/buttons.component';
import PostGrid from '../../shared/post-grid/post-grid.component';
import { isFulfilled } from '../../models/post-types.model';
import { posts as samplePosts } from '../../data/posts';

export default function FulfilledPosts() {
  const [posts, setPosts] = useState(() => samplePosts.filter(isFulfilled));

  return (
    <PostGrid
      posts={posts}
      showVolunteer
      renderActions={({ id }) => (
        <PillButton onClick={() => setPosts(posts.filter((post) => post.id !== id))}>Delete Post</PillButton>
      )}
    />
  );
}
