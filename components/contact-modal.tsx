"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Send } from "lucide-react"

interface ContactModalProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
}

export default function ContactModal({ isOpen, onOpenChange }: ContactModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px] bg-card/80 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">관리자 문의</DialogTitle>
          <DialogDescription>궁금한 점이나 요청사항을 남겨주시면 신속하게 답변드리겠습니다.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">이름</Label>
            <Input id="name" placeholder="성함을 입력하세요" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">이메일</Label>
            <Input id="email" type="email" placeholder="답변받을 이메일을 입력하세요" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">문의 내용</Label>
            <Textarea id="message" placeholder="문의하실 내용을 자세하게 적어주세요." className="min-h-[120px]" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" className="w-full">
            <Send className="mr-2 h-4 w-4" />
            문의 보내기
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
