export function serializeBrief({ name = '', email = '', message = '', services = [] } = {}) {
  const selected = [...new Set(services.map(service => service.trim()).filter(Boolean))];
  const lines = ['PAU5E project brief', ''];
  if (name.trim()) lines.push(`Name: ${name.trim()}`);
  if (email.trim()) lines.push(`Email: ${email.trim()}`);
  lines.push(`Selected services: ${selected.length ? selected.join(', ') : 'Not yet decided'}`);
  lines.push('', 'What I’m building:', message.trim());
  return lines.join('\n');
}
