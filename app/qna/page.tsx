"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { HelpCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import PostEditor from "@/components/post-editor"

const qnaItems = [
  {
    id: 1,
    question: "강의 환불 규정이 어떻게 되나요?",
    answer:
      "강의 구매 후 7일 이내, 그리고 전체 강의의 10% 미만 수강 시 전액 환불이 가능합니다. 자세한 내용은 이용약관을 참고해주세요.",
    author: "궁금해요",
    isAnswered: true,
  },
  {
    id: 2,
    question: "Enterprise 플랜의 정확한 가격이 궁금합니다.",
    answer:
      "Enterprise 플랜은 고객사의 규모와 요구사항에 따라 맞춤형으로 제공되므로 가격이 상이합니다. '문의하기' 버튼을 통해 연락 주시면 상세한 견적을 안내해 드리겠습니다.",
    author: "대표님",
    isAnswered: true,
  },
  {
    id: 3,
    question: "결제 오류가 계속 발생합니다. 어떻게 해야 하나요?",
    answer:
      "결제 오류 발생 시, 사용하시는 브라우저의 캐시를 삭제해보시거나 다른 결제수단을 이용해보시는 것을 권장합니다. 문제가 지속될 경우, 텔레그램 문의 채널로 연락주시면 신속하게 해결해드리겠습니다.",
    author: "도와주세요",
    isAnswered: true,
  },
  {
    id: 4,
    question: "구매한 제품은 다른 PC에서도 사용할 수 있나요?",
    answer: null,
    author: "궁금맨",
    isAnswered: false,
  },
]

export default function QnaPage() {
  const [isEditorOpen, setEditorOpen] = useState(false)

  return (
    <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-12"
        >
          <div>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">Q&A</h1>
            <p className="mt-2 text-muted-foreground">궁금한 점이 있다면 무엇이든 물어보세요.</p>
          </div>
          <Button onClick={() => setEditorOpen(true)}>질문하기</Button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {qnaItems.map((item) => (
                  <AccordionItem key={item.id} value={`item-${item.id}`}>
                    <AccordionTrigger className="text-lg hover:no-underline">
                      <div className="flex items-center justify-between w-full pr-4">
                        <div className="flex items-center gap-4">
                          <HelpCircle className="h-6 w-6 text-primary" />
                          <span>{item.question}</span>
                        </div>
                        <Badge
                          variant={item.isAnswered ? "default" : "destructive"}
                          className={item.isAnswered ? "bg-green-500/20 text-green-400" : ""}
                        >
                          {item.isAnswered ? "답변 완료" : "답변 대기"}
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 text-base text-muted-foreground">
                      {item.isAnswered
                        ? item.answer
                        : "관리자가 질문을 확인 중입니다. 빠른 시일 내에 답변드리겠습니다."}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      <PostEditor
        isOpen={isEditorOpen}
        onOpenChange={setEditorOpen}
        editorType="qna"
        title="질문하기"
        description="제품, 강의, 결제 등 무엇이든 물어보세요."
      />
    </main>
  )
}
