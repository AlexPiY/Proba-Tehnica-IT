const errorHandler = (err, req, res, next) => {
  console.error(err);

  // id in format gresit
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Id invalid" });
  }

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") });
  }

  // duplicat pe un camp unique (email)
  if (err.code === 11000) {
    return res.status(409).json({ message: "Valoarea exista deja" });
  }

  res.status(err.status || 500).json({ message: err.message || "Eroare de server" });
};

module.exports = errorHandler;
