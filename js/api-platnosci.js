// Udawane API zewnętrznej firmy obsługującej płatności.
// Nie możemy go zmienić. Przyjmuje kwotę w groszach i ma limit 1000 zł.

class ApiPlatnosci {
  makePayment(data) {
    if (data.amount > 100000) {
      return { status: "REJECTED" };
    }
    return { status: "OK" };
  }
}
