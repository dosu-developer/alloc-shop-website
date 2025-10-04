"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import Image from "next/image"
import {
  ShoppingCart,
  Lock,
  Percent,
  CheckCircle,
  XCircle,
  Info,
  PlusCircle,
  CalendarIcon,
  Clock,
  BookOpen,
  Star,
} from "lucide-react"
import { lectureItems, bundleItems, type Lecture, type Bundle } from "@/lib/lecture-data"

// --- Types ---
interface EnrollmentState {
  step: "idle" | "confirm" | "date" | "time" | "success" | "error"
  item: Lecture | Bundle | null
  lecturesInBundle?: Lecture[]
  selectedDate?: Date
  selectedTime?: string
  title?: string
  message?: string
}

// --- Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
}

const timeSlots = [
  { id: "morning", label: "오전 (09:00 ~ 12:00)" },
  { id: "afternoon", label: "오후 (14:00 ~ 17:00)" },
]

// --- Cards ---

const LectureCard = ({
  lecture,
  isEnrolled,
  canEnroll,
  onPurchase,
  onDescribe,
}: {
  lecture: Lecture
  isEnrolled: boolean
  canEnroll: boolean
  onPurchase: (item: Lecture) => void
  onDescribe: (item: Lecture) => void
}) => {
  const prerequisiteLecture = lecture.prerequisite ? lectureItems.find((l) => l.id === lecture.prerequisite) : null
  return (
    <motion.div variants={itemVariants} className="h-full">
      <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
        <CardHeader className="p-4 pb-2">
          <div className="relative mb-3">
            <Image
              src={lecture.image || "/placeholder.svg"}
              alt={lecture.title}
              width={350}
              height={197}
              className="w-full object-cover rounded-md"
            />
            <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-2 py-1 text-xs font-semibold rounded-md">
              {lecture.level}
            </div>
          </div>
          <CardTitle className="text-lg">{lecture.title}</CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 pb-2 flex-1">
          <div className="flex flex-wrap gap-1">
            {lecture.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {tag}
              </span>
            ))}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <span className="text-xl font-bold">₩{lecture.price.toLocaleString()}</span>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => onDescribe(lecture)}>
              <Info className="h-4 w-4" />
            </Button>
            {isEnrolled ? (
              <Button size="sm" disabled variant="outline">
                수강중
              </Button>
            ) : canEnroll ? (
              <Button size="sm" onClick={() => onPurchase(lecture)}>
                <ShoppingCart className="mr-2 h-4 w-4" /> 신청
              </Button>
            ) : (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div tabIndex={0}>
                      <Button size="sm" disabled>
                        <Lock className="mr-2 h-4 w-4" /> 불가
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>'{prerequisiteLecture?.title}' 강의를 먼저 수강해야 합니다.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

const BundleCard = ({
  bundle,
  lecturesInBundle,
  isEnrolled,
  canEnroll,
  onPurchase,
  onDescribe,
}: {
  bundle: Bundle
  lecturesInBundle: Lecture[]
  isEnrolled: boolean
  canEnroll: boolean
  onPurchase: (item: Bundle, lectures: Lecture[]) => void
  onDescribe: (item: Bundle, lectures: Lecture[]) => void
}) => {
  const totalOriginalPrice = lecturesInBundle.reduce((sum, l) => sum + l.price, 0)
  const finalPrice = Math.round(totalOriginalPrice * (1 - bundle.discount))
  const prerequisiteLecture = lecturesInBundle[0]?.prerequisite
    ? lectureItems.find((l) => l.id === lecturesInBundle[0].prerequisite)
    : null
  return (
    <motion.div variants={itemVariants} className="h-full">
      <Card className="h-full flex flex-col bg-card/50 backdrop-blur-sm border-2 border-primary/50 hover:border-primary transition-all duration-300 shadow-xl shadow-primary/10">
        <CardHeader className="p-3 pb-2">
          <div className="relative mb-2">
            <Image
              src={bundle.image || "/placeholder.svg"}
              alt={bundle.title}
              width={400}
              height={180}
              className="w-full h-32 object-cover rounded-md"
            />
            <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 text-xs font-bold rounded-full flex items-center gap-1">
              <Percent className="h-3 w-3" />
              <span>{bundle.discount * 100}% 할인</span>
            </div>
          </div>
          <CardTitle className="text-base">{bundle.title}</CardTitle>
        </CardHeader>
        <CardContent className="p-3 pt-0 pb-2 flex-1">
          <p className="text-xs text-muted-foreground mb-2">{bundle.description}</p>
          <div className="flex items-center gap-1 text-xs text-amber-600">
            <Star className="h-3 w-3 fill-current" />
            <span>보너스 챕터 {bundle.bonusChapters.length}개 포함</span>
          </div>
        </CardContent>
        <CardFooter className="p-3 pt-0 flex justify-between items-center">
          <div>
            <p className="text-xs text-muted-foreground line-through">₩{totalOriginalPrice.toLocaleString()}</p>
            <p className="text-lg font-bold text-primary">₩{finalPrice.toLocaleString()}</p>
          </div>
          <div className="flex gap-1">
            <Button size="sm" variant="secondary" onClick={() => onDescribe(bundle, lecturesInBundle)}>
              <BookOpen className="h-4 w-4" />
            </Button>
            {isEnrolled ? (
              <Button size="sm" disabled variant="outline">
                구매 완료
              </Button>
            ) : canEnroll ? (
              <Button
                size="sm"
                onClick={() => onPurchase(bundle, lecturesInBundle)}
                className="bg-primary hover:bg-primary/90"
              >
                <ShoppingCart className="mr-1 h-4 w-4" /> 구매
              </Button>
            ) : (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div tabIndex={0}>
                      <Button size="sm" disabled>
                        <Lock className="mr-1 h-4 w-4" /> 불가
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>'{prerequisiteLecture?.title}' 강의를 먼저 수강해야 합니다.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

// --- Dialogs ---

const LectureDetailDialog = ({
  item,
  lectures,
  open,
  onOpenChange,
}: {
  item: Lecture | Bundle | null
  lectures?: Lecture[]
  open: boolean
  onOpenChange: (open: boolean) => void
}) => {
  if (!item) return null
  const isBundle = "lectureIds" in item

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl bg-card/80 backdrop-blur-xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4">
            <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
          </div>
          <DialogTitle className="text-2xl">{item.title}</DialogTitle>
          <DialogDescription className="text-base pt-2">{item.description}</DialogDescription>
        </DialogHeader>
        <div className="mt-4 space-y-6">
          {isBundle ? (
            <>
              {/* 포함된 강의들 */}
              <div>
                <h3 className="font-semibold text-lg mb-3">포함된 강의</h3>
                {(item as Bundle).lectureIds.map((id) => {
                  const lecture = lectureItems.find((l) => l.id === id)
                  if (!lecture) return null
                  return (
                    <div key={id} className="mb-4 p-3 bg-muted/50 rounded-lg">
                      <h4 className="font-semibold mb-2">{lecture.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{lecture.description}</p>
                      <div className="space-y-1">
                        {lecture.chapters.map((chapter, index) => (
                          <div key={index} className="flex items-start text-sm">
                            <PlusCircle className="h-4 w-4 mr-2 mt-0.5 text-green-400 flex-shrink-0" />
                            <div className="flex-1">{chapter.title}</div>
                            <span className="text-xs text-muted-foreground ml-2">{chapter.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* 보너스 챕터 */}
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Star className="h-5 w-5 text-amber-500 fill-current" />
                  보너스 챕터 (패키지 전용)
                </h3>
                <div className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div className="space-y-2">
                    {(item as Bundle).bonusChapters.map((chapter, index) => (
                      <div key={index} className="flex items-start text-sm">
                        <Star className="h-4 w-4 mr-2 mt-0.5 text-amber-500 fill-current flex-shrink-0" />
                        <div className="flex-1 font-medium">{chapter.title}</div>
                        <span className="text-xs text-muted-foreground ml-2">{chapter.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div>
              <h3 className="font-semibold text-lg mb-3">챕터 정보</h3>
              <div className="space-y-2">
                {(item as Lecture).chapters.map((chapter, index) => (
                  <div key={index} className="flex items-start text-sm">
                    <PlusCircle className="h-5 w-5 mr-2 mt-0.5 text-green-400 flex-shrink-0" />
                    <div className="flex-1">{chapter.title}</div>
                    <span className="text-xs text-muted-foreground ml-2">{chapter.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

const EnrollmentDialog = ({
  state,
  setState,
  onEnroll,
  router,
}: {
  state: EnrollmentState
  setState: (state: EnrollmentState) => void
  onEnroll: (item: Lecture | Bundle, lectures: Lecture[] | undefined, date: Date, time: string) => void
  router: any
}) => {
  const { step, item, lecturesInBundle, selectedDate, selectedTime } = state
  const isOpen = step !== "idle"
  const close = () => setState({ step: "idle", item: null, lecturesInBundle: undefined })

  const getPrice = () => {
    if (!item) return 0
    if ("price" in item) return item.price
    return Math.round(
      (lecturesInBundle || []).reduce((sum: number, l: Lecture) => sum + l.price, 0) * (1 - item.discount),
    )
  }

  const renderContent = () => {
    if (!item) return null
    switch (step) {
      case "confirm":
        return (
          <>
            <DialogHeader>
              <DialogTitle>수강 신청 확인</DialogTitle>
              <DialogDescription>
                '{item.title}' 강의를 ₩{getPrice().toLocaleString()}에 신청하시겠습니까?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={close}>
                취소
              </Button>
              <Button onClick={() => setState({ ...state, step: "date" })}>다음</Button>
            </DialogFooter>
          </>
        )
      case "date":
        return (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" />
                날짜 선택
              </DialogTitle>
              <DialogDescription>수강을 시작할 날짜를 선택해주세요.</DialogDescription>
            </DialogHeader>
            <div className="flex justify-center py-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => setState({ ...state, selectedDate: date })}
                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                className="rounded-md border"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setState({ ...state, step: "confirm" })}>
                이전
              </Button>
              <Button onClick={() => setState({ ...state, step: "time" })} disabled={!selectedDate}>
                다음
              </Button>
            </DialogFooter>
          </>
        )
      case "time":
        return (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                시간 선택
              </DialogTitle>
              <DialogDescription>
                {selectedDate?.toLocaleDateString("ko-KR")} 날짜의 수강 시간을 선택해주세요.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <RadioGroup
                value={selectedTime}
                onValueChange={(time) => setState({ ...state, selectedTime: time })}
                className="space-y-2"
              >
                {timeSlots.map((slot) => (
                  <div key={slot.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={slot.id} id={slot.id} />
                    <Label htmlFor={slot.id}>{slot.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setState({ ...state, step: "date" })}>
                이전
              </Button>
              <Button
                onClick={() => onEnroll(item, lecturesInBundle, selectedDate!, selectedTime!)}
                disabled={!selectedTime}
              >
                신청 완료
              </Button>
            </DialogFooter>
          </>
        )
      case "success":
        return (
          <>
            <DialogHeader className="items-center text-center">
              <div className="p-3 bg-green-100 rounded-full mb-4">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <DialogTitle>신청 완료!</DialogTitle>
              <DialogDescription>강의 신청이 성공적으로 완료되었습니다. 마이페이지에서 확인하세요.</DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex-col gap-2 sm:flex-col sm:space-x-0">
              <Button onClick={() => router.push("/purchase-history")}>구매내역 확인하기</Button>
              <Button variant="outline" onClick={close}>
                닫기
              </Button>
            </DialogFooter>
          </>
        )
      case "error":
        return (
          <>
            <DialogHeader className="items-center text-center">
              <div className="p-3 bg-red-100 rounded-full mb-4">
                <XCircle className="h-10 w-10 text-red-600" />
              </div>
              <DialogTitle>{state.title || "오류 발생"}</DialogTitle>
              <DialogDescription>{state.message || "알 수 없는 오류가 발생했습니다."}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={close} className="w-full">
                확인
              </Button>
            </DialogFooter>
          </>
        )
      default:
        return null
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent className="sm:max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}

// --- Page ---

export default function LecturesPage() {
  const { user, purchaseLecture, purchaseBundle } = useAuth()
  const router = useRouter()
  const [detailDialog, setDetailDialog] = useState<{
    open: boolean
    item: Lecture | Bundle | null
    lectures?: Lecture[]
  }>({
    open: false,
    item: null,
  })
  const [enrollmentState, setEnrollmentState] = useState<EnrollmentState>({
    step: "idle",
    item: null,
    lecturesInBundle: undefined,
    selectedDate: undefined,
    selectedTime: undefined,
  })

  const handlePurchase = (item: Lecture | Bundle, lecturesInBundle?: Lecture[]) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    const price =
      "price" in item
        ? item.price
        : Math.round((lecturesInBundle || []).reduce((sum, l) => sum + l.price, 0) * (1 - item.discount))
    if (user.balance < price) {
      setEnrollmentState({ ...enrollmentState, step: "error", title: "잔액 부족", message: "수강료가 부족합니다." })
      return
    }
    setEnrollmentState({ step: "confirm", item: item, lecturesInBundle: lecturesInBundle })
  }

  const handleFinalEnrollment = (
    item: Lecture | Bundle,
    lecturesInBundle: Lecture[] | undefined,
    date: Date,
    time: string,
  ) => {
    const lectureDate = `${date.toLocaleDateString("ko-KR")} ${timeSlots.find((t) => t.id === time)?.label}`
    const success =
      "price" in item ? purchaseLecture(item, lectureDate) : purchaseBundle(item, lecturesInBundle!, lectureDate)
    if (success) {
      setEnrollmentState({ ...enrollmentState, step: "success" })
    } else {
      setEnrollmentState({
        ...enrollmentState,
        step: "error",
        title: "신청 실패",
        message: "이미 수강중이거나 선수 강의가 필요합니다.",
      })
    }
  }

  const csharpLectures = lectureItems.filter((l) => l.series === "csharp")
  const reLectures = lectureItems.filter((l) => l.series === "re")

  return (
    <>
      <main className="flex min-h-screen flex-col items-center pt-24 bg-background">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">전문 강의</h1>
            <p className="mx-auto mt-4 max-w-[700px] text-muted-foreground md:text-xl">
              실무 전문가의 깊이 있는 지식과 노하우를 배워보세요.
            </p>
          </motion.div>

          <Tabs defaultValue="individual" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="individual">개별 강의</TabsTrigger>
              <TabsTrigger value="bundle">묶음 패키지</TabsTrigger>
            </TabsList>
            <AnimatePresence mode="wait">
              <TabsContent value="individual" asChild>
                <motion.div
                  key="individual-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-8"
                >
                  <div className="space-y-12">
                    <div>
                      <h2 className="text-2xl font-bold mb-6">C# Winform 시리즈</h2>
                      <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                      >
                        {csharpLectures.map((lecture) => {
                          const isEnrolled = user?.enrolledLectures.some((l) => l.lectureId === lecture.id) ?? false
                          const canEnroll =
                            !lecture.prerequisite ||
                            (user?.enrolledLectures.some((l) => l.lectureId === lecture.prerequisite) ?? false)
                          return (
                            <LectureCard
                              key={lecture.id}
                              lecture={lecture}
                              isEnrolled={isEnrolled}
                              canEnroll={canEnroll}
                              onPurchase={handlePurchase}
                              onDescribe={(l) => setDetailDialog({ open: true, item: l })}
                            />
                          )
                        })}
                      </motion.div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold mb-6">리버스 엔지니어링 시리즈</h2>
                      <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                      >
                        {reLectures.map((lecture) => {
                          const isEnrolled = user?.enrolledLectures.some((l) => l.lectureId === lecture.id) ?? false
                          const canEnroll =
                            !lecture.prerequisite ||
                            (user?.enrolledLectures.some((l) => l.lectureId === lecture.prerequisite) ?? false)
                          return (
                            <LectureCard
                              key={lecture.id}
                              lecture={lecture}
                              isEnrolled={isEnrolled}
                              canEnroll={canEnroll}
                              onPurchase={handlePurchase}
                              onDescribe={(l) => setDetailDialog({ open: true, item: l })}
                            />
                          )
                        })}
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
              <TabsContent value="bundle" asChild>
                <motion.div
                  key="bundle-content"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-8"
                >
                  <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                  >
                    {bundleItems.map((bundle) => {
                      const lecturesInBundle = lectureItems.filter((l) => bundle.lectureIds.includes(l.id))
                      const isEnrolled = bundle.lectureIds.every(
                        (id) => user?.enrolledLectures.some((l) => l.lectureId === id) ?? false,
                      )
                      const firstLecture = lecturesInBundle[0]
                      const canEnroll =
                        !firstLecture?.prerequisite ||
                        (user?.enrolledLectures.some((l) => l.lectureId === firstLecture.prerequisite) ?? false)
                      return (
                        <BundleCard
                          key={bundle.id}
                          bundle={bundle}
                          lecturesInBundle={lecturesInBundle}
                          isEnrolled={isEnrolled}
                          canEnroll={canEnroll}
                          onPurchase={handlePurchase}
                          onDescribe={(b, l) => setDetailDialog({ open: true, item: b, lectures: l })}
                        />
                      )
                    })}
                  </motion.div>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </div>
      </main>
      <LectureDetailDialog
        item={detailDialog.item}
        lectures={detailDialog.lectures}
        open={detailDialog.open}
        onOpenChange={(open) => setDetailDialog({ ...detailDialog, open })}
      />
      <EnrollmentDialog
        state={enrollmentState}
        setState={setEnrollmentState}
        onEnroll={handleFinalEnrollment}
        router={router}
      />
    </>
  )
}
