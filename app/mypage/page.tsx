"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { lectureItems } from "@/lib/lecture-data"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Github, ShieldCheck, Trash2, CheckCircle, Star, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CheckedState } from "@radix-ui/react-checkbox"

const planBenefits = {
  Basic: ["기본 기능 접근", "일반 고객 지원", "마이너 업데이트"],
  Premium: ["모든 기능 접근", "우선 고객 지원", "마이너 업데이트", "베타 테스트 참여"],
  Professional: ["모든 기능 접근", "우선 고객 지원", "메이저 & 마이너 업데이트", "베타 테스트 참여"],
  Enterprise: ["모든 기능 접근", "전담 매니저 지원", "맞춤 기능 개발", "온프레미스 설치 옵션"],
}

export default function MyPage() {
  const { isLoggedIn, user, updateLectureProgress } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/auth/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>로딩 중...</p>
      </div>
    )
  }

  return (
    <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="container mx-auto px-4 md:px-6 py-16"
      >
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">계정 설정</h1>
          <p className="mt-4 text-muted-foreground md:text-xl">계정 정보 및 환경 설정을 관리하세요.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-8">
            {/* Profile Settings */}
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>프로필</CardTitle>
                <CardDescription>다른 사용자에게 보여지는 정보입니다.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <Button variant="outline">사진 변경</Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nickname">닉네임</Label>
                    <Input id="nickname" defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="id">아이디</Label>
                    <Input id="id" value={user.id} readOnly disabled />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input id="email" type="email" value={user.email} readOnly disabled />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>변경사항 저장</Button>
              </CardFooter>
            </Card>

            {/* Enrolled Lectures */}
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  수강중인 강의
                </CardTitle>
                <CardDescription>강의 진행률을 확인하고 학습을 계속하세요.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {user.enrolledLectures.length > 0 ? (
                  user.enrolledLectures.map((enrolled, idx) => {
                    const lecture = lectureItems.find((l) => l.id === enrolled.lectureId)
                    if (!lecture) return null

                    const completedCount = enrolled.completedChapters.filter(Boolean).length
                    const totalCount = lecture.chapters.length
                    const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

                    return (
                      <div key={lecture.id}>
                        {idx > 0 && <Separator className="mb-6" />}
                        <h4 className="font-semibold">{lecture.title}</h4>
                        <div className="flex items-center gap-4 mt-2">
                          <Progress value={progress} className="w-full" />
                          <span className="text-sm text-muted-foreground whitespace-nowrap">
                            {Math.round(progress)}%
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          {lecture.chapters.map((chapter, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <Checkbox
                                id={`${lecture.id}-chapter-${index}`}
                                checked={enrolled.completedChapters[index]}
                                onCheckedChange={(checked: CheckedState) => {
                                  updateLectureProgress(lecture.id, index, !!checked)
                                }}
                              />
                              <label
                                htmlFor={`${lecture.id}-chapter-${index}`}
                                className={cn(
                                  "text-sm font-medium leading-none cursor-pointer",
                                  enrolled.completedChapters[index] && "line-through text-muted-foreground",
                                )}
                              >
                                {chapter.title}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <p className="text-muted-foreground text-center py-4">아직 수강중인 강의가 없습니다.</p>
                )}
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>보안</CardTitle>
                <CardDescription>비밀번호 및 2단계 인증을 관리합니다.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>비밀번호 변경</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                    <Input type="password" placeholder="현재 비밀번호" />
                    <Input type="password" placeholder="새 비밀번호" />
                    <Input type="password" placeholder="새 비밀번호 확인" />
                  </div>
                </div>
                <Separator />
                <div>
                  <Label>2단계 인증 (2FA)</Label>
                  <div className="flex items-center justify-between mt-2 p-4 rounded-lg bg-secondary">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="h-6 w-6 text-primary" />
                      <p>2단계 인증이 비활성화되어 있습니다.</p>
                    </div>
                    <Switch />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button>보안 설정 업데이트</Button>
              </CardFooter>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Plan Information */}
            <Card className="bg-card/50 backdrop-blur-sm border-primary/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="text-primary" />
                  플랜 정보
                </CardTitle>
                <CardDescription>
                  현재 <span className="text-primary font-semibold">{user.plan}</span> 플랜을 사용 중입니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {planBenefits[user.plan as keyof typeof planBenefits].map((benefit, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Linked Accounts */}
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>연결된 계정</CardTitle>
                <CardDescription>소셜 계정을 연동하여 간편하게 로그인하세요.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub 계정 연결
                </Button>
              </CardContent>
            </Card>

            {/* Delete Account */}
            <Card className="bg-card/50 backdrop-blur-sm border-destructive/50">
              <CardHeader>
                <CardTitle className="text-destructive">계정 삭제</CardTitle>
                <CardDescription>계정과 모든 데이터를 영구적으로 삭제합니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full">
                      <Trash2 className="mr-2 h-4 w-4" />
                      계정 삭제하기
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>정말로 삭제하시겠습니까?</AlertDialogTitle>
                      <AlertDialogDescription>
                        이 작업은 되돌릴 수 없습니다. 계정이 영구적으로 삭제되며 모든 데이터가 서버에서 제거됩니다.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>취소</AlertDialogCancel>
                      <AlertDialogAction className="bg-destructive hover:bg-destructive/90">
                        네, 삭제합니다
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </main>
  )
}
