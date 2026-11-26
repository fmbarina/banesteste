export function isBlank(value: string | undefined): boolean {
  return value === undefined || value.trim() === "";
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

// Normaliza CPF/CNPJ/RG por consistência e para facilitar comparação
export function normalizeDocument(value: string): string {
  return value.trim().replace(/[./-]/g, "").toUpperCase();
}

export function formatDocument(value: string): string {
  if (value.length === 11) {
    return value.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
  }

  if (value.length === 14) {
    return value.replace(
      /^([A-Z0-9]{2})([A-Z0-9]{3})([A-Z0-9]{3})([A-Z0-9]{4})(\d{2})$/,
      "$1.$2.$3/$4-$5",
    );
  }

  return value;
}

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCurrency(value: number): string {
  return currency.format(value);
}
