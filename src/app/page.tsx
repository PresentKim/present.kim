import type {Metadata} from 'next'
import {PostList} from '@/components/PostList'
import {getPostList} from '@/lib/content/posts'

export const metadata: Metadata = {
  description: '개발이 취미인 김현재의 개발 기록과 프로젝트 회고',
}

export default async function Home() {
  const allPostsData = await getPostList()
  const recentPosts = allPostsData.slice(0, 6)

  return (
    <section aria-label="posts" className="container mx-auto max-w-4xl">
      <h2 className="mb-4 ml-4 text-2xl font-semibold">최근 포스트</h2>
      <PostList posts={recentPosts} />
    </section>
  )
}
