export const actions = {
  comment({input, name, db, fail}) {
    if (!Number.isSafeInteger(input.id) || input.id <= 0) fail('Invalid record ID');
    const message = input.data?.Message;
    if (typeof message !== 'string' || !message.trim() || message.length > 2000) fail('Enter a note of up to 2,000 characters');
    const event = {message:message.trim(), author:name, time:new Date().toISOString()};
    const row = db.prepare("SELECT data FROM records WHERE id=? AND owner=? AND kind='tickets' AND sample=0").get(input.id,name);
    if (!row) fail('Workspace record unavailable',404);
    const data = JSON.parse(row.data);
    const history = data.Conversation || [];
    if (history.length >= 100) fail('This record has reached its history limit',409);
    data.Conversation = [...history,event];
    db.prepare('UPDATE records SET data=? WHERE id=?').run(JSON.stringify(data),input.id);
    return {message:'Ticket note added'};
  }
};
