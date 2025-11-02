'use client'
import { dummyAdminDashboardData } from "@/assets/assets"
import Loading from "@/components/Loading"
import OrdersAreaChart from "@/components/OrdersAreaChart"
import { CircleDollarSignIcon, ShoppingBasketIcon, StoreIcon, TagsIcon } from "lucide-react"
import { useEffect, useState } from "react"

export default function AdminDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [loginData, setLoginData] = useState({
        username: '',
        password: ''
    })

    const handleLogin = (e) => {
        e.preventDefault()
        // Here you would typically validate credentials against your backend
        // For demo purposes, using hardcoded credentials
        if (loginData.username === 'un1ca' && loginData.password === 'Suman@2001') {
            setIsLoggedIn(true)
        } else {
            alert('Invalid credentials')
        }
    }

    const handleInputChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        })
    }

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '₹'

    const [loading, setLoading] = useState(true)
    const [dashboardData, setDashboardData] = useState({
        products: 0,
        revenue: 0,
        orders: 0,
        stores: 0,
        allOrders: [],
    })

    const dashboardCardsData = [
        { title: 'Total Products', value: dashboardData.products, icon: ShoppingBasketIcon },
        { title: 'Total Revenue', value: currency + dashboardData.revenue, icon: CircleDollarSignIcon },
        { title: 'Total Orders', value: dashboardData.orders, icon: TagsIcon },
        { title: 'Total Stores', value: dashboardData.stores, icon: StoreIcon },
    ]

    const fetchDashboardData = async () => {
        setDashboardData(dummyAdminDashboardData)
        setLoading(false)
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    if (loading) return <Loading />

    if (!isLoggedIn) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-gray-50">
                <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                    <h1 className="text-2xl font-medium text-slate-800 mb-6 text-center">Admin Login</h1>
                    
                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-slate-700">Username</span>
                            <input
                                type="text"
                                name="username"
                                value={loginData.username}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border border-slate-200 p-2"
                                required
                            />
                        </label>
                        
                        <label className="block">
                            <span className="text-slate-700">Password</span>
                            <input
                                type="password"
                                name="password"
                                value={loginData.password}
                                onChange={handleInputChange}
                                className="mt-1 block w-full rounded-md border border-slate-200 p-2"
                                required
                            />
                        </label>
                        
                        <button 
                            type="submit"
                            className="w-full bg-slate-800 text-white rounded-md py-2 hover:bg-slate-900 transition"
                        >
                            Login
                        </button>
                    </div>
                </form>
            </div>
        )
    }

    return (
        <div className="text-slate-500">
            <h1 className="text-2xl">Admin <span className="text-slate-800 font-medium">Dashboard</span></h1>

            {/* Cards */}
            <div className="flex flex-wrap gap-5 my-10 mt-4">
                {
                    dashboardCardsData.map((card, index) => (
                        <div key={index} className="flex items-center gap-10 border border-slate-200 p-3 px-6 rounded-lg">
                            <div className="flex flex-col gap-3 text-xs">
                                <p>{card.title}</p>
                                <b className="text-2xl font-medium text-slate-700">{card.value}</b>
                            </div>
                            <card.icon size={50} className=" w-11 h-11 p-2.5 text-slate-400 bg-slate-100 rounded-full" />
                        </div>
                    ))
                }
            </div>

            {/* Area Chart */}
            <OrdersAreaChart allOrders={dashboardData.allOrders} />
        </div>
    )
}