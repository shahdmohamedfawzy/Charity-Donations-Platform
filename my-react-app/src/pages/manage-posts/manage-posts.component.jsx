import React, { useState } from 'react';
import { PillButton } from '../../shared/buttons/buttons.component';
import PostGrid from '../../shared/post-grid/post-grid.component';
import { posts as samplePosts } from '../../data/posts';

export default function ManagePosts() {
  const [posts, setPosts] = useState(samplePosts);

  return (
    <PostGrid
      posts={posts}
      onSave={(updated) => setPosts(posts.map((post) => (post.id === updated.id ? updated : post)))}
      renderActions={({ id }) => (
        <PillButton onClick={() => setPosts(posts.filter((post) => post.id !== id))}>Delete Post</PillButton>
      )}
    />
  );
}
