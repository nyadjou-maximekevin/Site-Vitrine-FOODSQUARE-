import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../../shared/icon';
import { SITE, PHONE_LIST, whatsappLink } from '../../data/site';

@Component({
  selector: 'fs-contact',
  imports: [ReactiveFormsModule, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly site = SITE;
  protected readonly phones = PHONE_LIST;
  protected readonly wa = whatsappLink('Bonjour FoodSquare !');
  protected readonly motifs = ['Précommande', 'Livraison', 'Groupe / événement', 'Autre'];
  protected readonly sent = signal(false);

  protected readonly faq = [
    { q: 'Peut-on précommander ?', r: 'Oui. Appelez le +237 678 363 656 ou envoyez le formulaire, votre commande sera prête à votre arrivée.' },
    { q: 'Livrez-vous à domicile ?', r: 'Oui, appelez le +237 678 363 656 ou le +237 655 14 14 15 pour commander en livraison.' },
    { q: 'Vos produits sont-ils halal ?', r: 'Oui, tous nos produits sont certifiés halal.' },
    { q: 'Comment payer ?', r: 'En espèces ou par paiement mobile, sur place comme en livraison.' },
  ];

  protected readonly form = inject(FormBuilder).nonNullable.group({
    motif: ['Précommande'],
    nom: ['', Validators.required],
    telephone: ['', [Validators.required, Validators.pattern(/^[+\d\s().-]{8,}$/)]],
    date: [''],
    heure: [''],
    message: ['', Validators.required],
  });

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  /** Pas de serveur : le message est envoyé au restaurant via WhatsApp, déjà rédigé. */
  protected submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const lines = [
      `Bonjour FoodSquare ! (${v.motif})`,
      `Nom : ${v.nom}`,
      `Téléphone : ${v.telephone}`,
      v.date ? `Date : ${new Date(v.date).toLocaleDateString('fr-FR')}` : '',
      v.heure ? `Heure de retrait : ${v.heure}` : '',
      '',
      v.message,
    ].filter((l, i) => l !== '' || i === 5);
    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
    this.sent.set(true);
  }
}
