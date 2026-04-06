import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, UserRole } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileCheck, Loader2, Shield, User } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);
  const [activeTab, setActiveTab] = useState<UserRole>("client");
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const success = await login(email, password, activeTab);
      if (success) {
        toast.success("Logged in successfully!");
        navigate(activeTab === "admin" ? "/admin" : "/dashboard");
      } else {
        toast.error("Invalid credentials. Try the demo accounts below.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsGoogleSigningIn(true);
    try {
      await loginWithGoogle(activeTab);
      toast.success("Google login successful!");
      navigate(activeTab === "admin" ? "/admin" : "/dashboard");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Google login failed. Please try again.";
      toast.error(message);
    } finally {
      setIsGoogleSigningIn(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 🔹 Static Background */}
      <img
        src="/bg.jpg"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* 🌑 Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* 💡 Spotlight / light rays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] 
          bg-white/10 blur-3xl opacity-40 animate-pulse"></div>
      </div>

      {/* 🌫 Moving fog layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[200%] h-[200%] bg-white/5 blur-3xl opacity-20 
          animate-fogMove" />
        <div className="absolute w-[200%] h-[200%] bg-white/5 blur-2xl opacity-10 
          animate-fogMove2" />
      </div>

      {/* ✨ Subtle radial glow */}
      <div className="absolute inset-0 
        bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.08),_transparent_70%)]" />

      {/* 🔐 Login UI */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md p-4"
      >
        {/* Logo */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center space-y-2"
        >
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="inline-flex items-center justify-center w-14 h-14 rounded-2xl 
              bg-white/10 backdrop-blur-md border border-white/10 shadow-lg"
          >
            <FileCheck className="h-7 w-7 text-indigo-400" />
          </motion.div>

          <h1 className="text-2xl font-bold text-white">DocApproval</h1>
          <p className="text-gray-400 text-sm">Document approval workflow platform</p>
        </motion.div>

        {/* Glass Login Card */}
        <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 120 }}>
          <Card className="bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-white">Sign In</CardTitle>
              <CardDescription className="text-gray-400">
                Choose your role and enter credentials
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as UserRole)}>
                <TabsList className="grid w-full grid-cols-2 mb-4 bg-white/10">
                  <TabsTrigger value="client" className="text-white flex gap-2">
                    <User className="h-4 w-4" /> Client
                  </TabsTrigger>
                  <TabsTrigger value="admin" className="text-white flex gap-2">
                    <Shield className="h-4 w-4" /> Admin
                  </TabsTrigger>
                </TabsList>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <Label className="text-gray-300">Email</Label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </motion.div>

                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <Label className="text-gray-300">Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      disabled={isSubmitting || isGoogleSigningIn}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all"
                    >
                      {isSubmitting ? (
                        <span className="inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Signing In...
                        </span>
                      ) : (
                        <>Sign In as {activeTab === "admin" ? "Admin" : "Client"}</>
                      )}
                    </Button>
                  </motion.div>
                </form>

                <div className="my-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Separator className="bg-white/20" />
                    <span>OR</span>
                    <Separator className="bg-white/20" />
                  </div>
                </div>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    disabled={isSubmitting || isGoogleSigningIn}
                    className="w-full border-white/30 bg-white/10 text-white hover:bg-white/20"
                  >
                    {isGoogleSigningIn ? (
                      <span className="inline-flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Connecting Google...
                      </span>
                    ) : (
                      <>Continue with Google</>
                    )}
                  </Button>
                </motion.div>
              </Tabs>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-5 p-3 rounded-lg bg-white/10 text-xs text-gray-400 border border-white/10"
              >
                <p className="text-white font-medium">Demo Accounts</p>
                <p>Client: client@example.com / client123</p>
                <p>Admin: admin@example.com / admin123</p>
                <p className="mt-2 text-gray-300">Tip: Use your Gmail account with the Google button above.</p>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Login;