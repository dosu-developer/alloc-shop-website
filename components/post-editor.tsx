"use client"

import { useState } from "react"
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
import { Send, ImageIcon, Video, LinkIcon, Star } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface PostEditorProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  editorType: "review" | "community" | "qna"
  title: string
  description: string
}

const StarRating = ({ rating, setRating }: { rating: number; setRating: (r: number) => void }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-8 w-8 cursor-pointer transition-colors ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/50"
        }`}
        onClick={() => setRating(i + 1)}
      />
    ))}
  </div>
)

export default function PostEditor({ isOpen, onOpenChange, editorType, title, description }: PostEditorProps) {
  const [rating, setRating] = useState(0)

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[640px] bg-card/80 backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {editorType === "review" && (
            <div className="grid gap-2">
              <Label>제품/강의 선택</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="후기를 남길 항목을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="optimizer">Alloc Optimizer Pro</SelectItem>
                  <SelectItem value="vpn">Secure Guard VPN</SelectItem>
                  <SelectItem value="react-class">React & Next.js 마스터클래스</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor="post-title">제목</Label>
            <Input id="post-title" placeholder="제목을 입력하세요" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="post-content">내용</Label>
            <Textarea id="post-content" placeholder="내용을 입력하세요." className="min-h-[180px]" />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon">
                <ImageIcon className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <LinkIcon className="h-5 w-5" />
              </Button>
            </div>
            {editorType === "review" && <StarRating rating={rating} setRating={setRating} />}
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" className="w-full">
            <Send className="mr-2 h-4 w-4" />
            작성 완료
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
