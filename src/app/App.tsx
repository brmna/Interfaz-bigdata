import { useState } from 'react';
import { Upload, Sparkles, TrendingUp, Clock, BarChart3, FileText, MessageSquare } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Comment {
  id: number;
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
}

export default function App() {
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, text: "Este producto es excelente, me encanta la calidad", sentiment: 'positive', confidence: 0.95 },
    { id: 2, text: "Muy decepcionado con el servicio al cliente", sentiment: 'negative', confidence: 0.89 },
    { id: 3, text: "El envío llegó en tiempo y forma", sentiment: 'neutral', confidence: 0.72 },
    { id: 4, text: "¡Increíble experiencia! Lo recomiendo totalmente", sentiment: 'positive', confidence: 0.98 },
    { id: 5, text: "No funciona como esperaba, pésima compra", sentiment: 'negative', confidence: 0.91 },
    { id: 6, text: "Es normal, cumple con lo básico", sentiment: 'neutral', confidence: 0.68 },
  ]);
  const [inputText, setInputText] = useState('');

  const stats = {
    total: comments.length,
    accuracy: 0.87,
    processingTime: 1.2,
    positive: comments.filter(c => c.sentiment === 'positive').length,
    negative: comments.filter(c => c.sentiment === 'negative').length,
    neutral: comments.filter(c => c.sentiment === 'neutral').length,
  };

  const pieData = [
    { name: 'Positivo', value: stats.positive, color: '#86efac' },
    { name: 'Negativo', value: stats.negative, color: '#fca5a5' },
    { name: 'Neutral', value: stats.neutral, color: '#e0e7ff' },
  ];

  const barData = [
    { sentiment: 'Positivo', cantidad: stats.positive, color: '#86efac' },
    { sentiment: 'Negativo', cantidad: stats.negative, color: '#fca5a5' },
    { sentiment: 'Neutral', cantidad: stats.neutral, color: '#e0e7ff' },
  ];

  const handleAnalyze = () => {
    if (!inputText.trim()) return;

    const sentiments: Array<'positive' | 'negative' | 'neutral'> = ['positive', 'negative', 'neutral'];
    const randomSentiment = sentiments[Math.floor(Math.random() * sentiments.length)];
    const newComment: Comment = {
      id: comments.length + 1,
      text: inputText,
      sentiment: randomSentiment,
      confidence: Math.random() * 0.3 + 0.7,
    };

    setComments([newComment, ...comments]);
    setInputText('');
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-[#86efac] text-green-900';
      case 'negative': return 'bg-[#fca5a5] text-red-900';
      case 'neutral': return 'bg-[#e0e7ff] text-indigo-900';
      default: return 'bg-gray-200 text-gray-900';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-purple-300 rounded-2xl shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-black/75 from-purple-600  bg-clip-text text-transparent">
              Análisis de Sentimiento
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Plataforma inteligente para analizar automáticamente el sentimiento en comentarios de usuarios
          </p>
        </header>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <MessageSquare className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm text-gray-500">Total Comentarios</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm text-gray-500">Precisión del Modelo</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{(stats.accuracy * 100).toFixed(0)}%</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Tiempo Procesamiento</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{stats.processingTime}s</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-pink-100 rounded-lg">
                <BarChart3 className="w-5 h-5 text-pink-600" />
              </div>
              <span className="text-sm text-gray-500">Positivos</span>
            </div>
            <p className="text-3xl font-bold text-gray-800">{((stats.positive / stats.total) * 100).toFixed(0)}%</p>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-800">Analizar Nuevo Comentario</h2>
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
              placeholder="Escribe un comentario para analizar..."
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all"
            />
            <button
              onClick={handleAnalyze}
              className="px-6 py-3 bg-pink-300 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-sm hover:shadow-md flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Analizar
            </button>
            <button className="px-6 py-3 bg-blue-300 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all shadow-sm hover:shadow-md flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Subir CSV
            </button>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribución de Sentimientos</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Comparativa por Categoría</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="sentiment" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Bar dataKey="cantidad" radius={[12, 12, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Resultados del Análisis</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Comentario</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Sentimiento</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Confianza</th>
                </tr>
              </thead>
              <tbody>
                {comments.map((comment) => (
                  <tr key={comment.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 text-sm text-gray-600">{comment.id}</td>
                    <td className="py-4 px-4 text-sm text-gray-800 max-w-md">{comment.text}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getSentimentColor(comment.sentiment)}`}>
                        {comment.sentiment === 'positive' ? 'Positivo' : comment.sentiment === 'negative' ? 'Negativo' : 'Neutral'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">{(comment.confidence * 100).toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
