import React, { useState } from 'react';
import { PillButton } from '../components/common/Buttons';
import PostGrid from '../components/posts/PostGrid';
import { isFulfilled } from '../components/posts/postTypes';
import { posts as samplePosts } from '../data/posts';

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
