import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '@/App';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Search, Package, DollarSign, Layers } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductsPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchTerm, products]);

  const loadProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      toast.error('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    if (!searchTerm) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <Layout>
      <div className="space-y-6 fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: '#f4d03f' }}>Produtos</h1>
            <p className="text-gray-400">Gerencie produtos de alta complexidade</p>
          </div>
          {(user?.role === 'admin' || user?.role === 'editor') && (
            <Button
              data-testid="create-product-button"
              onClick={() => navigate('/products/new')}
              className="rounded-full px-6 text-black font-semibold"
              style={{ background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Novo Produto
            </Button>
          )}
        </div>

        {/* Search */}
        <div className="glass-card p-4" style={{ background: 'rgba(26, 61, 46, 0.1)', borderColor: 'rgba(212, 175, 55, 0.15)' }}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <Input
              data-testid="search-products-input"
              type="text"
              placeholder="Buscar produtos por nome, categoria ou descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 bg-black/30 border-gray-700 text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="shimmer inline-block w-12 h-12 rounded-full"></div>
            <p className="text-gray-400 mt-4">Carregando produtos...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12 glass-card" style={{ background: 'rgba(26, 61, 46, 0.1)', borderColor: 'rgba(212, 175, 55, 0.15)' }}>
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-600" />
            <p className="text-gray-400 text-lg">
              {searchTerm ? 'Nenhum produto encontrado' : 'Nenhum produto cadastrado'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="glass-card cursor-pointer group"
                onClick={() => navigate(`/products/${product.id}`)}
                style={{ background: 'rgba(26, 61, 46, 0.1)', borderColor: 'rgba(212, 175, 55, 0.15)' }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{
                      background: 'linear-gradient(135deg, #2d5f46 0%, #3a7558 100%)'
                    }}>
                      <Package className="w-6 h-6" style={{ color: '#f4d03f' }} />
                    </div>
                    <div className="px-3 py-1 rounded-full text-xs font-medium" style={{
                      background: 'rgba(212, 175, 55, 0.2)',
                      color: '#d4af37'
                    }}>
                      {product.category}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-2 group-hover:text-yellow-400 transition-colors" style={{ color: '#e0e0e0' }}>
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'rgba(212, 175, 55, 0.15)' }}>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" style={{ color: '#d4af37' }} />
                      <span className="font-bold" style={{ color: '#f4d03f' }}>
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-500">
                        Estoque: {product.stock}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}