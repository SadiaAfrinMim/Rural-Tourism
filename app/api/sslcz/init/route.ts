export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body) {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 })
  }

  const store_id = process.env.SSLCZ_STORE_ID
  const store_passwd = process.env.SSLCZ_STORE_PASSWD

  // If credentials are missing, return a helpful message
  if (!store_id || !store_passwd) {
    return Response.json(
      {
        ok: false,
        error: "Missing SSLCZ_STORE_ID / SSLCZ_STORE_PASSWD",
        hint: "Add credentials to Environment Variables and redeploy.",
      },
      { status: 400 },
    )
  }

  const {
    amount,
    tranId,
    successUrl,
    failUrl,
    cancelUrl,
    customer: { name, email, phone, address },
  } = body

  const form = new URLSearchParams({
    store_id,
    store_passwd,
    total_amount: String(amount),
    currency: "BDT",
    tran_id: tranId,
    success_url: successUrl,
    fail_url: failUrl,
    cancel_url: cancelUrl,
    emi_option: "0",
    cus_name: name,
    cus_email: email,
    cus_add1: address || "BD",
    cus_city: "Dhaka",
    cus_postcode: "1205",
    cus_country: "Bangladesh",
    cus_phone: phone,
    shipping_method: "NO",
    product_name: "Tour Package",
    product_category: "Travel",
    product_profile: "general",
  })

  // Sandbox init endpoint per SSLCOMMERZ docs
  const res = await fetch("https://sandbox.sslcommerz.com/gwprocess/v4/api.php", {
    method: "POST",
    body: form,
  })

  const data = await res.json().catch(() => ({}) as any)
  const url = data?.GatewayPageURL || null

  if (!url) {
    return Response.json({ ok: false, error: "Could not get GatewayPageURL", raw: data }, { status: 500 })
  }

  return Response.json({ ok: true, url })
}
