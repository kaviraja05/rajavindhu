exports.getAll = (req, res) => res.json(['value1', 'value2']);
exports.getOne = (req, res) => res.json('value');
exports.create = (req, res) => res.status(204).end();
exports.update = (req, res) => res.status(204).end();
exports.remove = (req, res) => res.status(204).end();
