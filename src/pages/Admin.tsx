import React, { useState } from "react";
import { useProductStore } from "@/lib/productStore";
import { Product, ProductCategory, brands } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trash2, Plus, Edit, Package, Image, Tag, Smartphone, Laptop, Watch, Headphones, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const emptyProduct: Omit<Product, "id"> = {
  name: "",
  brand: "Samsung",
  price: 0,
  image: "",
  ram: "",
  storage: "",
  specs: [],
  inStock: true,
  category: "new",
};

const ProductForm = ({ product, setProduct, isNew, handleAddProduct, handleUpdateProduct, brands, specsInput, setSpecsInput }: any) => (
  <div className="grid gap-5 py-4 max-h-[70vh] overflow-y-auto pr-2 no-scrollbar">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Name</Label>
        <Input value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} className="rounded-xl h-11" />
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-medium">Brand</Label>
        <Select value={product.brand} onValueChange={(v) => setProduct({ ...product, brand: v })}>
          <SelectTrigger className="rounded-xl h-11"><SelectValue /></SelectTrigger>
          <SelectContent className="rounded-xl">
            {brands.map((b: string) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
            <SelectItem value="Generic">Generic</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Price (₹)</Label>
        <Input type="number" value={product.price} onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })} className="rounded-xl h-11" />
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-medium">Original Price (₹)</Label>
        <Input type="number" value={product.originalPrice || ""} onChange={(e) => setProduct({ ...product, originalPrice: Number(e.target.value) || undefined })} className="rounded-xl h-11" />
      </div>
    </div>
    <div className="space-y-2">
      <Label className="text-sm font-medium">Image URL</Label>
      <Input value={product.image} onChange={(e) => setProduct({ ...product, image: e.target.value })} className="rounded-xl h-11" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Category</Label>
        <Select value={product.category} onValueChange={(v) => setProduct({ ...product, category: v as ProductCategory })}>
          <SelectTrigger className="rounded-xl h-11"><SelectValue /></SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="new">New Phone</SelectItem>
            <SelectItem value="used">Used Phone</SelectItem>
            <SelectItem value="tablet">Tablet</SelectItem>
            <SelectItem value="smartwatch">Smartwatch</SelectItem>
            <SelectItem value="laptop">Laptop</SelectItem>
            <SelectItem value="accessory">Accessory</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-medium">RAM</Label>
        <Input value={product.ram} onChange={(e) => setProduct({ ...product, ram: e.target.value })} className="rounded-xl h-11" />
      </div>
      <div className="space-y-2">
        <Label className="text-sm font-medium">Storage</Label>
        <Input value={product.storage} onChange={(e) => setProduct({ ...product, storage: e.target.value })} className="rounded-xl h-11" />
      </div>
    </div>
    {product.category === "used" && (
      <div className="space-y-2">
        <Label className="text-sm font-medium">Condition</Label>
        <Select value={product.condition || "Good"} onValueChange={(v) => setProduct({ ...product, condition: v })}>
          <SelectTrigger className="rounded-xl h-11"><SelectValue /></SelectTrigger>
          <SelectContent className="rounded-xl">
            <SelectItem value="Excellent">Excellent</SelectItem>
            <SelectItem value="Good">Good</SelectItem>
            <SelectItem value="Average">Average</SelectItem>
          </SelectContent>
        </Select>
      </div>
    )}
    <div className="space-y-2">
      <Label className="text-sm font-medium">Specs (comma-separated)</Label>
      <Input value={specsInput} onChange={(e) => setSpecsInput(e.target.value)} placeholder='6.7" AMOLED, 50MP Camera, 5000mAh' className="rounded-xl h-11" />
    </div>
    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
      <Switch checked={product.inStock} onCheckedChange={(v) => setProduct({ ...product, inStock: v })} />
      <Label className="cursor-pointer">In Stock</Label>
    </div>
    <Button onClick={isNew ? handleAddProduct : handleUpdateProduct} className="w-full h-12 rounded-xl text-base font-bold shadow-lg shadow-primary/20">
      {isNew ? "Add Product" : "Update Product"}
    </Button>
  </div>
);

const Admin = () => {
  const { products, addProduct, updateProduct, deleteProduct, toggleCarousel, toggleOffer, carouselItems, offerItems } =
    useProductStore();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState<Omit<Product, "id">>(emptyProduct);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [specsInput, setSpecsInput] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === adminPassword) {
      setIsAuthenticated(true);
      toast({ title: "Access Granted", description: "Welcome to the Secure Hub." });
    } else {
      toast({ variant: "destructive", title: "Access Denied", description: "Incorrect Matrix Key." });
    }
  };

  const filteredProducts = filterCategory === "all" ? products : products.filter((p) => p.category === filterCategory);

  const handleAddProduct = () => {
    const id = `p_${Date.now()}`;
    addProduct({ ...newProduct, id, specs: specsInput.split(",").map((s) => s.trim()).filter(Boolean) });
    setNewProduct(emptyProduct);
    setSpecsInput("");
    setAddDialogOpen(false);
    toast({ title: "Product added successfully" });
  };

  const handleUpdateProduct = () => {
    if (!editProduct) return;
    updateProduct(editProduct.id, { ...editProduct, specs: specsInput.split(",").map((s) => s.trim()).filter(Boolean) });
    setEditProduct(null);
    setEditDialogOpen(false);
    toast({ title: "Product updated successfully" });
  };

  const handleDelete = (id: string) => {
    deleteProduct(id);
    toast({ title: "Product deleted" });
  };

  const categories = [
    { id: "all", label: "All", icon: <Package className="h-3.5 w-3.5" /> },
    { id: "new", label: "New", icon: <Smartphone className="h-3.5 w-3.5" /> },
    { id: "used", label: "Used", icon: <Smartphone className="h-3.5 w-3.5" /> },
    { id: "tablet", label: "Tablets", icon: <Laptop className="h-3.5 w-3.5" /> },
    { id: "laptop", label: "Laptops", icon: <Laptop className="h-3.5 w-3.5" /> },
    { id: "smartwatch", label: "Watches", icon: <Watch className="h-3.5 w-3.5" /> },
    { id: "accessory", label: "Accessory", icon: <Headphones className="h-3.5 w-3.5" /> },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center section-padding py-20 bg-background overflow-hidden relative">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-[#FF9900]/10 rounded-full blur-[120px] animate-pulse" />
        
        <Card className="w-full max-w-md glass-card-amazon p-8 rounded-[2.5rem] border-border/50 shadow-2xl relative z-10 animate-in fade-in zoom-in duration-500">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/20">
              <Lock className="text-primary" size={32} />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-foreground">Secure Matrix Access</h1>
            <p className="text-sm text-muted-foreground mt-2 font-medium uppercase tracking-widest text-[10px]">Administrative Clearance Required</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Access Key</Label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="h-14 rounded-2xl bg-muted/30 border-border/50 text-center text-lg font-bold tracking-widest focus:ring-primary/20"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest gap-2 group transition-all hover:shadow-xl hover:shadow-primary/20">
              Decrypt Access <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-center gap-2">
            <ShieldCheck size={14} className="text-[#FF9900]" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground">Authorized Personnel Only</span>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="section-padding py-24 md:py-32 min-h-screen">
      <div className="glass-card p-5 sm:p-8 md:p-12 rounded-[1.5rem] md:rounded-[2.5rem] shadow-2xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="text-[10px] uppercase tracking-widest border-[#FF9900]/30 text-[#FF9900]">Secure Access</Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">Manage products, carousel items, and offers</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button variant="outline" onClick={() => setIsAuthenticated(false)} className="rounded-xl h-12 px-4 italic font-bold">Lock</Button>
            <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex-1 sm:flex-none h-12 px-6 rounded-xl shadow-lg shadow-primary/20"><Plus className="mr-2 h-4 w-4" />Add Product</Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg w-[95vw] rounded-2xl">
                <DialogHeader><DialogTitle>Add New Product</DialogTitle></DialogHeader>
                <ProductForm 
                  product={newProduct} 
                  setProduct={setNewProduct} 
                  isNew 
                  handleAddProduct={handleAddProduct}
                  handleUpdateProduct={handleUpdateProduct}
                  brands={brands}
                  specsInput={specsInput}
                  setSpecsInput={setSpecsInput}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Tabs defaultValue="products" className="w-full">
          <TabsList className="mb-6 w-full flex overflow-x-auto no-scrollbar justify-start sm:justify-center h-auto p-1 bg-muted/50 rounded-xl">
            <TabsTrigger value="products" className="flex-shrink-0 gap-2 px-6 py-2.5 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><Package className="h-4 w-4" />Products ({products.length})</TabsTrigger>
            <TabsTrigger value="carousel" className="flex-shrink-0 gap-2 px-6 py-2.5 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><Image className="h-4 w-4" />Carousel ({carouselItems.length})</TabsTrigger>
            <TabsTrigger value="offers" className="flex-shrink-0 gap-2 px-6 py-2.5 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm"><Tag className="h-4 w-4" />Offers ({offerItems.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <div className="flex flex-wrap gap-2 mb-8 items-center bg-muted/20 p-2 rounded-2xl">
              {categories.map((c) => (
                <Button 
                  key={c.id} 
                  size="sm" 
                  variant={filterCategory === c.id ? "default" : "ghost"} 
                  onClick={() => setFilterCategory(c.id)} 
                  className={`rounded-xl px-4 flex items-center gap-2 h-10 transition-all ${filterCategory === c.id ? "shadow-md shadow-primary/20" : "hover:bg-muted"}`}
                >
                  {c.icon}
                  <span className="text-xs font-bold uppercase tracking-wider">{c.label}</span>
                </Button>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((p) => (
                <Card key={p.id} className="overflow-hidden border-none glass-card hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={p.image} alt={p.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-contain bg-muted/50 p-2 border border-border group-hover:scale-105 transition-transform" />
                        {!p.inStock && (
                          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] rounded-2xl flex items-center justify-center">
                            <span className="text-[8px] font-black uppercase tracking-widest text-destructive">Sold Out</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black text-[#FF9900] uppercase tracking-widest">{p.brand}</span>
                          <Badge variant="secondary" className="text-[9px] px-1.5 py-0 uppercase font-black tracking-tighter">
                            {p.category}
                          </Badge>
                        </div>
                        <h3 className="font-black truncate text-sm sm:text-base leading-tight mb-1">{p.name}</h3>
                        <p className="text-base font-black text-foreground">
                          ₹{p.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                      <div className="flex gap-1">
                        {carouselItems.includes(p.id) && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" title="In Carousel" />}
                        {offerItems.includes(p.id) && <div className="w-2 h-2 rounded-full bg-[#CC0C39]" title="Special Offer" />}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 rounded-xl border border-border hover:bg-primary/10 hover:text-primary transition-all"
                          onClick={() => {
                            setEditProduct(p);
                            setSpecsInput(p.specs.join(", "));
                            setEditDialogOpen(true);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-9 w-9 rounded-xl border border-border text-destructive hover:bg-destructive/10 transition-all" 
                          onClick={() => handleDelete(p.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="carousel">
            <p className="text-xs sm:text-sm text-muted-foreground mb-6 px-1 italic">Visual Matrix: Select premium items to showcase in the site's high-resolution carousel decks.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((p) => (
                <Card key={p.id} className="border-none glass-card">
                  <CardContent className="p-4 flex items-center gap-4">
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-contain bg-white/5 p-1" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate text-sm">{p.name}</h3>
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{p.brand} • {p.category}</p>
                    </div>
                    <div className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all ${carouselItems.includes(p.id) ? "bg-primary/10 text-primary border border-primary/20" : "bg-muted/30 text-muted-foreground"}`}>
                      <Label className="text-[10px] font-black uppercase tracking-wider cursor-pointer">{carouselItems.includes(p.id) ? "Active" : "Static"}</Label>
                      <Switch className="scale-90" checked={carouselItems.includes(p.id)} onCheckedChange={() => toggleCarousel(p.id)} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="offers">
            <p className="text-xs sm:text-sm text-muted-foreground mb-6 px-1 italic">Offer Management: Configure real-time discount labels and promotional states for individual units.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((p) => (
                <Card key={p.id} className="border-none glass-card overflow-hidden">
                  <CardContent className="p-4 flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-contain bg-white/5 p-1" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold truncate text-sm">{p.name}</h3>
                        <p className="text-[10px] font-black text-[#FF9900] uppercase tracking-widest">Live: ₹{p.price.toLocaleString()}</p>
                      </div>
                      <div className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all ${offerItems.includes(p.id) ? "bg-[#CC0C39]/10 text-[#CC0C39] border border-[#CC0C39]/20" : "bg-muted/30 text-muted-foreground"}`}>
                        <Label className="text-[10px] font-black uppercase tracking-wider cursor-pointer">{offerItems.includes(p.id) ? "Live Offer" : "Normal"}</Label>
                        <Switch
                          className="scale-90"
                          checked={offerItems.includes(p.id)}
                          onCheckedChange={() => toggleOffer(p.id, p.offerLabel || "Special Offer")}
                        />
                      </div>
                    </div>
                    
                    {offerItems.includes(p.id) && (
                      <div className="flex items-center gap-2 mt-2 pt-4 border-t border-border/50 animate-in fade-in slide-in-from-top-2">
                        <Tag size={14} className="text-muted-foreground" />
                        <Input
                          className="h-10 text-xs flex-1 rounded-xl bg-muted/20"
                          placeholder="e.g. EXTRA ₹5,000 OFF"
                          value={p.offerLabel || ""}
                          onChange={(e) => updateProduct(p.id, { offerLabel: e.target.value })}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="max-w-lg w-[95vw] rounded-2xl">
            <DialogHeader><DialogTitle>Refine Specification Matrix</DialogTitle></DialogHeader>
            {editProduct && (
              <ProductForm 
                product={editProduct} 
                setProduct={setEditProduct} 
                isNew={false} 
                handleAddProduct={handleAddProduct}
                handleUpdateProduct={handleUpdateProduct}
                brands={brands}
                specsInput={specsInput}
                setSpecsInput={setSpecsInput}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Admin;
