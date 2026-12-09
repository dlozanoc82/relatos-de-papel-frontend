import { useState } from "react";
import type { FormEvent } from "react";

import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Input } from "../../ui/forms/Input";
import { Checkbox } from "../../ui/forms/Checkbox";
import { Button } from "../../ui/Button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim() || !accepted) return;

    setIsSubscribed(true);
    setEmail("");
    setAccepted(false);
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <div className="newsletter-form-fields">
        <Input
          type="email"
          name="email"
          variant="default"
          size="lg"
          placeholder="Tu correo electrónico"
          aria-label="Correo electrónico"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setIsSubscribed(false);
          }}
          required
        />

        <Button
          type="submit"
          variant="inverse"
          size="lg"
          rightIcon={<ArrowRight />}
        >
          Suscribirme
        </Button>
      </div>

      <div className="newsletter-form-consent">
        <Checkbox
          name="consent"
          variant="inverse"
          size="sm"
          label="Acepto recibir comunicaciones comerciales."
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
          required
        />
      </div>

      <div
        className="newsletter-form-feedback"
        role="status"
        aria-live="polite"
      >
        {isSubscribed && (
          <p className="newsletter-form-success">
            <CheckCircle2 aria-hidden="true" />
            Suscripción simulada correctamente.
          </p>
        )}
      </div>
    </form>
  );
}
