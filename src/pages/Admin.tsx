import { useState } from "react";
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
import { Trash2, Plus, Edit, Package, Image, Tag } from "lucide-react";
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

const Admin = () => {
  const { products, addProduct, updateProduct, deleteProduct, toggleCarousel, toggleOffer, carouselItems, offerItems } =
    useProductStore();
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState<Omit<Product, "id">>(emptyProduct);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [specsInput, setSpecsInput] = useState("");
  const [offerLabelInput, setOfferLabelInput] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");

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

  const ProductForm = ({ product, setProduct, isNew }: { product: any; setProduct: (p: any) => void; isNew: boolean }) => (
    <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto pr-2">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Name</Label>
          <Input value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Brand</Label>
          <Select value={product.brand} onValueChange={(v) => setProduct({ ...product, brand: v })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              <SelectItem value="Generic">Generic</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Price (₹)</Label>
          <Input type="number" value={product.price} onChange={(e) => setProduct({ ...product, price: Number(e.target.value) })} />
        </div>
        <div className="space-y-2">
          <Label>Original Price (₹)</Label>
          <Input type="number" value={product.originalPrice || ""} onChange={(e) => setProduct({ ...product, originalPrice: Number(e.target.value) || undefined })} />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Image URL</Label>
        <Input value={product.image} onChange={(e) => setProduct({ ...product, image: e.target.value })} />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={product.category} onValueChange={(v) => setProduct({ ...product, category: v as ProductCategory })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="used">Used</SelectItem>
              <SelectItem value="accessory">Accessory</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>RAM</Label>
          <Input value={product.ram} onChange={(e) => setProduct({ ...product, ram: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Storage</Label>
          <Input value={product.storage} onChange={(e) => setProduct({ ...product, storage: e.target.value })} />
        </div>
      </div>
      {product.category === "used" && (
        <div className="space-y-2">
          <Label>Condition</Label>
          <Select value={product.condition || "Good"} onValueChange={(v) => setProduct({ ...product, condition: v })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Excellent">Excellent</SelectItem>
              <SelectItem value="Good">Good</SelectItem>
              <SelectItem value="Average">Average</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
      <div className="space-y-2">
        <Label>Specs (comma-separated)</Label>
        <Input value={specsInput} onChange={(e) => setSpecsInput(e.target.value)} placeholder='6.7" AMOLED, 50MP Camera, 5000mAh' />
      </div>
      <div className="flex items-center gap-2">
        <Switch checked={product.inStock} onCheckedChange={(v) => setProduct({ ...product, inStock: v })} />
        <Label>In Stock</Label>
      </div>
      <Button onClick={isNew ? handleAddProduct : handleUpdateProduct} className="w-full">
        {isNew ? "Add Product" : "Update Product"}
      </Button>
    </div>
  );

  return (
    <div className="section-padding py-24 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage products, carousel items, and offers</p>
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" />Add Product</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Add New Product</DialogTitle></DialogHeader>
            <ProductForm product={newProduct} setProduct={setNewProduct} isNew />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="products">
        <TabsList className="mb-6">
          <TabsTrigger value="products" className="gap-2"><Package className="h-4 w-4" />All Products ({products.length})</TabsTrigger>
          <TabsTrigger value="carousel" className="gap-2"><Image className="h-4 w-4" />Carousel Items ({carouselItems.length})</TabsTrigger>
          <TabsTrigger value="offers" className="gap-2"><Tag className="h-4 w-4" />Offers ({offerItems.length})</TabsTrigger>
        </TabsList>

        {/* ALL PRODUCTS */}
        <TabsContent value="products">
          <div className="flex gap-2 mb-4">
            {["all", "new", "used", "accessory"].map((c) => (
              <Button key={c} size="sm" variant={filterCategory === c ? "default" : "outline"} onClick={() => setFilterCategory(c)}>
                {c === "all" ? "All" : c === "new" ? "New" : c === "used" ? "Used" : "Accessories"}
              </Button>
            ))}
          </div>
          <div className="grid gap-3">
            {filteredProducts.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-4 flex items-center gap-4">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold truncate">{p.name}</h3>
                      <Badge variant={p.category === "new" ? "default" : "secondary"}>{p.category}</Badge>
                      {carouselItems.includes(p.id) && <Badge variant="outline" className="text-primary border-primary">Carousel</Badge>}
                      {offerItems.includes(p.id) && <Badge className="bg-destructive">Offer</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{p.brand} • ₹{p.price.toLocaleString()} {p.inStock ? "" : "• Out of Stock"}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setEditProduct(p);
                        setSpecsInput(p.specs.join(", "));
                        setEditDialogOpen(true);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDelete(p.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* CAROUSEL */}
        <TabsContent value="carousel">
          <p className="text-sm text-muted-foreground mb-4">Toggle which products appear in homepage carousels.</p>
          <div className="grid gap-3">
            {products.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-4 flex items-center gap-4">
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.brand} • {p.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Label className="text-sm">{carouselItems.includes(p.id) ? "Shown" : "Hidden"}</Label>
                    <Switch checked={carouselItems.includes(p.id)} onCheckedChange={() => toggleCarousel(p.id)} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* OFFERS */}
        <TabsContent value="offers">
          <p className="text-sm text-muted-foreground mb-4">Toggle offer status and set offer labels for products.</p>
          <div className="grid gap-3">
            {products.map((p) => (
              <Card key={p.id}>
                <CardContent className="p-4 flex items-center gap-4">
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium truncate">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">₹{p.price.toLocaleString()}</p>
                    {offerItems.includes(p.id) && p.offerLabel && (
                      <Badge className="mt-1 bg-destructive">{p.offerLabel}</Badge>
                    )}
                  </div>
                  {offerItems.includes(p.id) && (
                    <Input
                      className="w-32"
                      placeholder="e.g. ₹5,000 off"
                      value={p.offerLabel || ""}
                      onChange={(e) => updateProduct(p.id, { offerLabel: e.target.value })}
                    />
                  )}
                  <div className="flex items-center gap-2">
                    <Label className="text-sm">{offerItems.includes(p.id) ? "Offer" : "No offer"}</Label>
                    <Switch
                      checked={offerItems.includes(p.id)}
                      onCheckedChange={() => toggleOffer(p.id, p.offerLabel || "Special Offer")}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Edit Product</DialogTitle></DialogHeader>
          {editProduct && <ProductForm product={editProduct} setProduct={setEditProduct} isNew={false} />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
