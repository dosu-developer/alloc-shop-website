"use client"
import { motion } from "framer-motion"
import { Eye } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const notices = [
  {
    id: 1,
    category: "점검",
    title: "서버 점검 안내 (08/01 02:00 ~ 04:00)",
    date: "2024-07-31",
    views: 1204,
  },
  {
    id: 2,
    category: "업데이트",
    title: "Alloc Optimizer v2.5 업데이트",
    date: "2024-07-30",
    views: 2891,
  },
  {
    id: 3,
    category: "안내",
    title: "개인정보처리방침 개정 안내",
    date: "2024-07-28",
    views: 950,
  },
  {
    id: 4,
    category: "신규",
    title: "신규 강의 '게임 해킹 및 RE' 오픈!",
    date: "2024-07-25",
    views: 3542,
  },
  {
    id: 5,
    category: "이벤트",
    title: "여름맞이 할인 이벤트 종료 안내",
    date: "2024-07-22",
    views: 1888,
  },
]

export default function NoticesPage() {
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
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">공지사항</h1>
            <p className="mt-2 text-muted-foreground">Alloc Shop의 최신 소식과 중요한 정보를 확인하세요.</p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <Card className="bg-card/50 backdrop-blur-sm">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px] text-center">분류</TableHead>
                    <TableHead>제목</TableHead>
                    <TableHead className="w-[120px] text-center">작성일</TableHead>
                    <TableHead className="w-[80px] text-center">
                      <Eye className="h-4 w-4 mx-auto" />
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notices.map((notice) => (
                    <TableRow key={notice.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell className="text-center">
                        <Badge variant="outline">{notice.category}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{notice.title}</TableCell>
                      <TableCell className="text-center text-muted-foreground">{notice.date}</TableCell>
                      <TableCell className="text-center text-muted-foreground">{notice.views}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  )
}
