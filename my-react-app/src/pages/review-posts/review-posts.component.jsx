import React, { useState } from 'react';
import { PillButton } from '../../shared/buttons/buttons.component';
import { MessageDialog } from '../../shared/dialogs/dialogs.component';
import PostGrid from '../../shared/post-grid/post-grid.component';
import { posts as samplePosts } from '../../data/posts';

export default function ReviewPosts() {
  const [posts, setPosts] = useState(samplePosts);
  const [result, setResult] = useState(null);

  const review = (id, decision) => {
    setPosts(posts.filter((post) => post.id !== id));
    setResult({ title: `Request ${decision}`, message: `Post ${id} was successfully ${decision.toLowerCase()}.` });
  };

  return (
    <>
      <PostGrid
        posts={posts}
        showProgress={false}
        renderActions={({ id }) => (
          <>
            <PillButton onClick={() => review(id, 'Accepted')}>Accept Request</PillButton>
            <PillButton onClick={() => review(id, 'Rejected')}>Reject Request</PillButton>
          </>
        )}
      />
      {result && <MessageDialog {...result} onClose={() => setResult(null)} />}
    </>
  );
}
