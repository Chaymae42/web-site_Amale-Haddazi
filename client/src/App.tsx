import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Articles from "@/pages/articles";
import ArticleDetail from "@/pages/article-detail";
import EventDetail from "@/pages/event-detail";
import ProductDetail from "@/pages/product-detail";
import GalleryDetail from "@/pages/gallery-detail";
import LifestyleDetail from "@/pages/lifestyle-detail";
import SignatureDetail from "@/pages/signature-detail";
import AboutPage from "@/pages/about";
import { HomeScrollHandler } from "@/components/HomeScrollHandler";

function Router() {
  return (
    <>
      <HomeScrollHandler />
      <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutPage} />
      <Route path="/articles/:id" component={ArticleDetail} />
      <Route path="/articles" component={Articles} />
      <Route path="/events/:id" component={EventDetail} />
      <Route path="/products/:id" component={ProductDetail} />
      <Route path="/gallery/:id" component={GalleryDetail} />
      <Route path="/lifestyle/:id" component={LifestyleDetail} />
      <Route path="/signature/:id" component={SignatureDetail} />
      <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
