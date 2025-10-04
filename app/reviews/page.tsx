"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Star, ThumbsUp, MessageSquare } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import PostEditor from "@/components/post-editor"

const reviews = [
  {
    id: 1,
    product: "Alloc Optimizer Pro",
    author: "Alloc팬",
    avatar: "/placeholder.svg?width=40&height=40",
    rating: 5,
    title: "PC가 날아다녀요! 정말 최고네요!",
    content:
      "반신반의하면서 구매했는데, 정말 놀랍습니다. 클릭 한 번으로 PC가 이렇게 빨라질 수 있다니... 게임 프레임도 안정되고 부팅 속도도 빨라졌어요. 개발자님 정말 감사합니다!",
    likes: 28,
    comments: 5,
  },
  {
    id: 2,
    product: "React & Next.js 마스터클래스",
    author: "열공모드",
    avatar: "/placeholder.svg?width=40&height=40",
    rating: 5,
    title: "강의 퀄리티가 남다릅니다.",
    content:
      "실무에서 바로 써먹을 수 있는 꿀팁이 가득합니다. 다른 곳에서는 들을 수 없었던 깊이 있는 내용이었어요. 강사님의 설명도 귀에 쏙쏙 들어옵니다. 강력 추천!",
    likes: 45,
    comments: 12,
  },
  {
    id: 3,
    product: "Secure Guard VPN",
    author: "스피디",
    avatar: "/placeholder.svg?width=40&height=40",
    rating: 4,
    title: "속도도 빠르고 안정적이네요.",
    content:
      "VPN은 속도가 느릴 거라는 편견이 있었는데, Secure Guard VPN은 정말 빠릅니다. 해외 서버에 접속해도 끊김이 거의 없어서 만족스럽게 사용하고 있습니다. UI가 조금 더 예뻤으면 좋겠어요.",
    likes: 19,
    comments: 3,
  },
]

const ReviewCard = ({ review }: { review: (typeof reviews)[0] }) => (
  <Card className="bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
    <CardHeader>
      <div className="flex justify-between items-start">
        <div>
          <Badge variant="outline" className="mb-2">
            {review.product}
          </Badge>
          <CardTitle>{review.title}</CardTitle>
        </div>
        <div className="flex items-center gap-1 text-yellow-400">
          {[...Array(review.rating)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
          {[...Array(5 - review.rating)].map((_, i) => (
            <Star key={i} className="h-5 w-5 text-muted-foreground/50" />
          ))}
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-muted-foreground">{review.content}</p>
    </CardContent>
    <CardFooter className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarImage src={review.avatar || "/placeholder.svg"} />
          <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
        </Avatar>
        <span className="text-sm font-medium">{review.author}</span>
      </div>
      <div className="flex items-center gap-4 text-muted-foreground">
        <Button variant="ghost" size="sm" className="flex items-center gap-1">
          <ThumbsUp className="h-4 w-4" />
          <span className="text-sm">{review.likes}</span>
        </Button>
        <Button variant="ghost" size="sm" className="flex items-center gap-1">
          <MessageSquare className="h-4 w-4" />
          <span className="text-sm">{review.comments}</span>
        </Button>
      </div>
    </CardFooter>
  </Card>
)

export default function ReviewsPage() {
  const [isEditorOpen, setEditorOpen] = useState(false)

  return (
    <>
      <PostEditor
        isOpen={isEditorOpen}
        onOpenChange={setEditorOpen}
        editorType="review"
        title="구매후기 작성"
        description="제품 및 강의에 대한 솔직한 후기를 남겨주세요."
      />
      <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Star className="mx-auto h-16 w-16 text-primary" />
            <h1 className="mt-8 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">구매후기</h1>
            <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
              실제 사용자들이 남긴 생생한 후기를 확인해보세요.
            </p>
            <Button className="mt-6" onClick={() => setEditorOpen(true)}>
              후기 작성하기
            </Button>
          </motion.div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <ReviewCard review={review} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
