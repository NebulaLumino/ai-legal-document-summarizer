import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { documentType, jurisdiction, clientSophistication, purpose, keyProvisions } = body;

  if (!documentType) {
    return NextResponse.json({ error: 'Document type is required' }, { status: 400 });
  }

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
  }

  const prompt = `You are an expert legal document analyst and attorney. Analyze and summarize the following legal document based on the provided parameters:

**Document Type:** ${documentType}
**Jurisdiction:** ${jurisdiction || 'Not specified'}
**Client Sophistication:** ${clientSophistication || 'General business user'}
**Purpose of Summary:** ${purpose || 'General understanding'}
**Key Provisions to Highlight:** ${keyProvisions || 'All significant provisions'}

Please generate a comprehensive legal document summary including:

1. **EXECUTIVE SUMMARY** — A 2-3 paragraph overview of the document's purpose, scope, and key takeaways. Written for a ${clientSophistication || 'business'} audience.

2. **KEY TERMS & DEFINITIONS** — A structured list of the most important defined terms and phrases in the document, with plain-language explanations.

3. **OBLIGATIONS** — A clear breakdown of each party's obligations under the document. Use bullet points and be specific about what must/must not be done, by whom, and when.

4. **RISKS & CONCERNS** — An analysis of the key legal and business risks embedded in this document. Identify:
   - Unfavorable provisions for your client
   - Ambiguous language that could lead to disputes
   - Unusual or one-sided terms
   - Missing protections

5. **RECOMMENDED COUNSEL REVIEW** — Specific items that require review by qualified legal counsel before signing. Flag anything that deviates from standard market terms.

Format your response clearly with markdown headers. Use plain language where possible while maintaining legal accuracy.`;

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 4000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API error: ${response.status}` }, { status: 500 });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No output generated.';

    return NextResponse.json({ result: content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: `Request failed: ${message}` }, { status: 500 });
  }
}
