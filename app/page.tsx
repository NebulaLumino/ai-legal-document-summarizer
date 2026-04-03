'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    documentType: '',
    jurisdiction: '',
    clientSophistication: 'Business executive',
    purpose: '',
    keyProvisions: '',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.documentType) {
      setError('Document type is required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">📄</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              AI Legal Document Summarizer
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transform complex legal documents into clear executive summaries with key terms, obligations, risks, and counsel recommendations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Document Type *</label>
              <select name="documentType" value={form.documentType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" required>
                <option value="">Select document type...</option>
                <option value="Contract / Agreement">Contract / Agreement</option>
                <option value="Lease Agreement">Lease Agreement</option>
                <option value="Employment Agreement">Employment Agreement</option>
                <option value="Partnership Agreement">Partnership Agreement</option>
                <option value="Merger Agreement">Merger Agreement</option>
                <option value="License Agreement">License Agreement</option>
                <option value="Settlement Agreement">Settlement Agreement</option>
                <option value="Regulatory Filing">Regulatory Filing</option>
                <option value="Corporate Bylaws">Corporate Bylaws</option>
                <option value="NDA / Confidentiality Agreement">NDA / Confidentiality Agreement</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Jurisdiction</label>
              <input type="text" name="jurisdiction" value={form.jurisdiction} onChange={handleChange} placeholder="e.g., State of California" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Client Sophistication</label>
              <select name="clientSophistication" value={form.clientSophistication} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                <option value="General consumer">General consumer</option>
                <option value="Business executive">Business executive</option>
                <option value="Experienced business owner">Experienced business owner</option>
                <option value="Sophisticated investor">Sophisticated investor</option>
                <option value="Attorney / Legal professional">Attorney / Legal professional</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Purpose of Summary</label>
              <input type="text" name="purpose" value={form.purpose} onChange={handleChange} placeholder="e.g., Evaluating for signature" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Key Provisions to Highlight</label>
              <textarea name="keyProvisions" value={form.keyProvisions} onChange={handleChange} rows={3} placeholder="e.g., Limitation of liability, non-compete, indemnification..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
            </div>
          </div>

          {error && <div className="bg-red-900/30 border border-red-800 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Analyzing Document...' : 'Summarize Legal Document'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-blue-400 mb-4">Document Summary</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
