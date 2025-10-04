"use client"
import { createContext, useContext, useState, type ReactNode } from "react"
import type { Lecture, Bundle } from "@/lib/lecture-data"

interface Purchase {
  id: string
  date: string
  item: string
  price: number
  status: "Completed" | "Refunded"
  type: "product" | "lecture" | "plan"
  licenseCode?: string
  details?: string
}

interface LectureProgress {
  lectureId: string
  completedChapters: boolean[]
}

// "일반"을 포함하도록 타입 정의 수정
type UserRank = "일반" | "Premium" | "VIP" | "VVIP"

interface User {
  id: string
  name: string
  email: string
  avatar: string
  balance: number
  isFirstCharge: boolean
  plan: "Basic" | "Premium" | "Professional" | "Enterprise"
  purchases: Purchase[]
  enrolledLectures: LectureProgress[]
  cumulativeCharge: number
  rank: UserRank // 수정된 타입 적용
}

interface AuthContextType {
  isLoggedIn: boolean
  user: User | null
  login: () => void
  logout: () => void
  chargeBalance: (amount: number) => void
  purchaseProductWithLicense: (productName: string, price: number) => string | null
  purchaseLecture: (lecture: Lecture, lectureDate: string) => boolean
  purchaseBundle: (bundle: Bundle, lecturesInBundle: Lecture[], lectureDate: string) => boolean
  updateLectureProgress: (lectureId: string, chapterIndex: number, isCompleted: boolean) => void
  purchasePlan: (planName: "Premium" | "Professional" | "Enterprise", price: number) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  const login = () => {
    setIsLoggedIn(true)
    setUser({
      id: "alloc-user-01",
      name: "Alloc 사용자",
      email: "user@alloc.shop",
      avatar: "/placeholder.svg?width=100&height=100",
      balance: 0,
      isFirstCharge: true,
      plan: "Basic",
      purchases: [
        {
          id: "PO_456",
          date: "2024-07-01",
          item: "Alloc Optimizer",
          price: 49000,
          status: "Completed",
          type: "product",
          licenseCode: "ALLOC-OPT-R2D2C3P0",
        },
      ],
      enrolledLectures: [],
      cumulativeCharge: 0,
      rank: "일반", // 기본 등급을 "일반"으로 설정
    })
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUser(null)
  }

  const chargeBalance = (amount: number) => {
    if (user) {
      const bonus = user.isFirstCharge ? amount * 0.1 : 0
      const newBalance = user.balance + amount + bonus
      const newCumulativeCharge = user.cumulativeCharge + amount

      let newRank: UserRank = user.rank
      if (newCumulativeCharge >= 10000000) {
        newRank = "VVIP"
      } else if (newCumulativeCharge >= 5000000) {
        newRank = "VIP"
      } else if (newCumulativeCharge >= 2500000) {
        newRank = "Premium"
      }

      setUser({
        ...user,
        balance: newBalance,
        cumulativeCharge: newCumulativeCharge,
        rank: newRank,
        isFirstCharge: false,
      })
    }
  }

  const addPurchase = (purchaseData: Omit<Purchase, "id" | "date" | "status">) => {
    if (!user) return false

    const newPurchase: Purchase = {
      ...purchaseData,
      id: `PO_${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString().split("T")[0],
      status: "Completed",
    }

    setUser((currentUser) => {
      if (!currentUser) return null
      return {
        ...currentUser,
        balance: currentUser.balance - purchaseData.price,
        purchases: [...currentUser.purchases, newPurchase],
      }
    })
    return true
  }

  const purchaseProductWithLicense = (productName: string, price: number) => {
    if (user && user.balance >= price) {
      const licenseCode = `ALLOC-${productName.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-8)}`
      addPurchase({
        item: productName,
        price,
        type: "product",
        licenseCode,
      })
      return licenseCode
    }
    return null
  }

  const updateLectureProgress = (lectureId: string, chapterIndex: number, isCompleted: boolean) => {
    setUser((currentUser) => {
      if (!currentUser) return null
      const updatedLectures = currentUser.enrolledLectures.map((lecture) => {
        if (lecture.lectureId === lectureId) {
          const newCompletedChapters = [...lecture.completedChapters]
          newCompletedChapters[chapterIndex] = isCompleted
          return { ...lecture, completedChapters: newCompletedChapters }
        }
        return lecture
      })
      return { ...currentUser, enrolledLectures: updatedLectures }
    })
  }

  const purchaseLecture = (lecture: Lecture, lectureDate: string) => {
    if (!user || user.balance < lecture.price) return false

    if (lecture.prerequisite) {
      const hasPrerequisite = user.enrolledLectures.some((l) => l.lectureId === lecture.prerequisite)
      if (!hasPrerequisite) {
        console.error(`Prerequisite ${lecture.prerequisite} not met for ${lecture.id}`)
        return false
      }
    }

    const isAlreadyEnrolled = user.enrolledLectures.some((l) => l.lectureId === lecture.id)
    if (isAlreadyEnrolled) return false

    const success = addPurchase({
      item: lecture.title,
      price: lecture.price,
      type: "lecture",
      details: `수강일: ${lectureDate}`,
    })

    if (success) {
      setUser((currentUser) => {
        if (!currentUser) return null
        const newEnrolledLecture: LectureProgress = {
          lectureId: lecture.id,
          completedChapters: Array(lecture.chapters.length).fill(false),
        }
        return {
          ...currentUser,
          enrolledLectures: [...currentUser.enrolledLectures, newEnrolledLecture],
        }
      })
      return true
    }
    return false
  }

  const purchaseBundle = (bundle: Bundle, lecturesInBundle: Lecture[], lectureDate: string) => {
    if (!user) return false

    const totalOriginalPrice = lecturesInBundle.reduce((sum, l) => sum + l.price, 0)
    const finalPrice = Math.round(totalOriginalPrice * (1 - bundle.discount))

    if (user.balance < finalPrice) return false

    const firstLectureInBundle = lecturesInBundle.find((l) => l.id === bundle.lectureIds[0])
    if (firstLectureInBundle?.prerequisite) {
      const hasPrerequisite = user.enrolledLectures.some((l) => l.lectureId === firstLectureInBundle.prerequisite)
      if (!hasPrerequisite) {
        console.error(`Prerequisite ${firstLectureInBundle.prerequisite} not met for bundle ${bundle.id}`)
        return false
      }
    }

    const success = addPurchase({
      item: bundle.title,
      price: finalPrice,
      type: "lecture",
      details: `패키지 수강일: ${lectureDate}`,
    })

    if (success) {
      setUser((currentUser) => {
        if (!currentUser) return null
        const newEnrolledLectures: LectureProgress[] = lecturesInBundle
          .filter((l) => !currentUser.enrolledLectures.some((el) => el.lectureId === l.id))
          .map((l) => ({
            lectureId: l.id,
            completedChapters: Array(l.chapters.length).fill(false),
          }))

        return {
          ...currentUser,
          enrolledLectures: [...currentUser.enrolledLectures, ...newEnrolledLectures],
        }
      })
      return true
    }
    return false
  }

  const purchasePlan = (planName: "Premium" | "Professional" | "Enterprise", price: number) => {
    if (user && user.balance >= price) {
      const success = addPurchase({
        item: `${planName} 플랜 업그레이드`,
        price,
        type: "plan",
      })
      if (success) {
        setUser((currentUser) => currentUser && { ...currentUser, plan: planName })
        return true
      }
    }
    return false
  }

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        user,
        login,
        logout,
        chargeBalance,
        purchaseProductWithLicense,
        purchaseLecture,
        purchaseBundle,
        updateLectureProgress,
        purchasePlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
