import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '@/App';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Minus, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function CreateProductPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    images: []
  });
  const [specifications, setSpecifications] = useState([{ key: '', value: '' }]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const specsObject = specifications.reduce((acc, spec) => {
        if (spec.key && spec.value) {
          acc[spec.key] = spec.value;
        }
        return acc;
      }, {});

      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        specifications: specsObject
      };

      await axios.post(`${API}/products`, productData);
      
      toast.success('Produto criado com sucesso!');
      navigate('/products');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Erro ao criar produto');
    } finally {
      setLoading(false);
    }
  };

  const addSpecification = () => {
    setSpecifications([...specifications, { key: '', value: '' }]);
  };

  const removeSpecification = (index) => {
    setSpecifications(specifications.filter((_, i) => i !== index));
  };

  const updateSpecification = (index, field, value) => {
    const updated = [...specifications];
    updated[index][field] = value;
    setSpecifications(updated);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6 fade-in">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            data-testid="back-button"
            onClick={() => navigate('/products')}
            variant="outline"
            className="rounded-full"
            style={{ borderColor: 'rgba(212, 175, 55, 0.3)', color: '#e0e0e0' }}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-4xl font-bold" style={{ color: '#f4d03f' }}>Novo Produto</h1>
            <p className="text-gray-400">Cadastre um novo produto no sistema</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card className="glass-card" style={{ background: 'rgba(26, 61, 46, 0.1)', borderColor: 'rgba(212, 175, 55, 0.15)' }}>
            <CardHeader>
              <CardTitle style={{ color: '#e0e0e0' }}>Informações Básicas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-gray-300">Nome do Produto</Label>
                <Input
                  id="name"
                  data-testid="product-name-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-black/30 border-gray-700 text-white"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-gray-300">Descrição</Label>
                <Textarea
                  id="description"
                  data-testid="product-description-input"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={4}
                  className="bg-black/30 border-gray-700 text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="category" className="text-gray-300">Categoria</Label>
                  <Input
                    id="category"
                    data-testid="product-category-input"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    className="bg-black/30 border-gray-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="price" className="text-gray-300">Preço (R$)</Label>
                  <Input
                    id="price"
                    data-testid="product-price-input"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    className="bg-black/30 border-gray-700 text-white"
                  />
                </div>

                <div>
                  <Label htmlFor="stock" className="text-gray-300">Estoque</Label>
                  <Input
                    id="stock"
                    data-testid="product-stock-input"
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    required
                    className="bg-black/30 border-gray-700 text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Specifications */}
          <Card className="glass-card" style={{ background: 'rgba(26, 61, 46, 0.1)', borderColor: 'rgba(212, 175, 55, 0.15)' }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle style={{ color: '#e0e0e0' }}>Especificações Técnicas</CardTitle>
                <Button
                  type="button"
                  data-testid="add-specification-button"
                  onClick={addSpecification}
                  size="sm"
                  className="rounded-full text-black"
                  style={{ background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)' }}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Adicionar
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {specifications.map((spec, index) => (
                <div key={index} className="flex gap-3" data-testid={`specification-row-${index}`}>
                  <Input
                    placeholder="Nome da especificação"
                    value={spec.key}
                    onChange={(e) => updateSpecification(index, 'key', e.target.value)}
                    className="bg-black/30 border-gray-700 text-white"
                  />
                  <Input
                    placeholder="Valor"
                    value={spec.value}
                    onChange={(e) => updateSpecification(index, 'value', e.target.value)}
                    className="bg-black/30 border-gray-700 text-white"
                  />
                  {specifications.length > 1 && (
                    <Button
                      type="button"
                      onClick={() => removeSpecification(index)}
                      size="icon"
                      variant="outline"
                      className="shrink-0"
                      style={{ borderColor: 'rgba(212, 175, 55, 0.3)', color: '#e0e0e0' }}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex gap-4 justify-end">
            <Button
              type="button"
              data-testid="cancel-button"
              onClick={() => navigate('/products')}
              variant="outline"
              className="rounded-full px-8"
              style={{ borderColor: 'rgba(212, 175, 55, 0.3)', color: '#e0e0e0' }}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              data-testid="submit-product-button"
              disabled={loading}
              className="rounded-full px-8 text-black font-semibold"
              style={{ background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)' }}
            >
              {loading ? 'Criando...' : 'Criar Produto'}
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}