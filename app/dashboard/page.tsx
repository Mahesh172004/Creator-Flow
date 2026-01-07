import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-zinc-400">Welcome back, Creator. Here&apos;s your channel performance.</p>
                </div>
                <Button variant="premium" className="gap-2">
                    <Plus className="w-4 h-4" /> New Request
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-zinc-900/50 border-zinc-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Active Orders</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">2</div>
                        <p className="text-xs text-zinc-500 mt-1">1 in editing, 1 in review</p>
                    </CardContent>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Total Videos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">24</div>
                        <p className="text-xs text-green-500 mt-1">+4 this month</p>
                    </CardContent>
                </Card>
                <Card className="bg-zinc-900/50 border-zinc-800">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-zinc-400">Hours Saved</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">128</div>
                        <p className="text-xs text-zinc-500 mt-1">Approx. 5.3 days</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity / Placeholder */}
            <Card className="bg-zinc-900/50 border-zinc-800 h-96 flex items-center justify-center border-dashed">
                <div className="text-center">
                    <h3 className="text-lg font-medium mb-1">No recent activity</h3>
                    <p className="text-zinc-500 text-sm">Your recent file uploads and status updates will appear here.</p>
                </div>
            </Card>
        </div>
    );
}
