"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { ThumbsUp, Eye } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import PostEditor from "@/components/post-editor"

const posts = [
  {
    id: 1,
    category: "자유",
    title: "C# 스터디원 구합니다. 초보도 환영!",
    author: "개발꿈나무",
    date: "2024-07-12",
    views: 102,
    likes: 15,
  },
  {
    id: 2,
    category: "정보",
    title: "Next.js 15 버전 마이그레이션 후기 및 팁 공유",
    author: "Next사랑",
    date: "2024-07-11",
    views: 256,
    likes: 42,
  },
  {
    id: 3,
    category: "질문",
    title: "다들 어떤 IDE 사용하시나요? VSCode 확장 프로그램 추천 좀...",
    author: "코딩툴",
    date: "2024-07-11",
    views: 189,
    likes: 22,
  },
  {
    id: 4,
    category: "자유",
    title: "Alloc Optimizer Pro 사용 꿀팁 공유합니다.",
    author: "최적화장인",
    date: "2024-07-10",
    views: 98,
    likes: 18,
  },
]

export default function CommunityPage() {
  const [isEditorOpen, setEditorOpen] = useState(false)

  return (
    <>
      <PostEditor
        isOpen={isEditorOpen}
        onOpenChange={setEditorOpen}
        editorType="community"
        title="새 글 작성"
        description="자유롭게 이야기를 나누어 보세요."
      />
      <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-between items-center mb-12"
          >
            <div>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">자유게시판</h1>
              <p className="mt-2 text-muted-foreground">자유롭게 정보를 공유하고 소통하는 공간입니다.</p>
            </div>
            <Button onClick={() => setEditorOpen(true)}>글쓰기</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px] text-center">분류</TableHead>
                      <TableHead>제목</TableHead>
                      <TableHead className="w-[150px] text-center">작성자</TableHead>
                      <TableHead className="w-[120px] text-center">작성일</TableHead>
                      <TableHead className="w-[80px] text-center">
                        <Eye className="h-4 w-4 mx-auto" />
                      </TableHead>
                      <TableHead className="w-[80px] text-center">
                        <ThumbsUp className="h-4 w-4 mx-auto" />
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {posts.map((post) => (
                      <TableRow key={post.id} className="cursor-pointer hover:bg-muted/50">
                        <TableCell className="text-center">
                          <Badge variant="outline">{post.category}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">{post.title}</TableCell>
                        <TableCell className="text-center text-muted-foreground">{post.author}</TableCell>
                        <TableCell className="text-center text-muted-foreground">{post.date}</TableCell>
                        <TableCell className="text-center text-muted-foreground">{post.views}</TableCell>
                        <TableCell className="text-center text-muted-foreground">{post.likes}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </>
  )
}
