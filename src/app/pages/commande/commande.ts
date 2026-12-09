import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon';
import { Qty } from '../../shared/qty';
import { Cart, formatPrice } from '../../data/cart';
import { SITE, todayHours, whatsappLink } from '../../data/site';

@Component({
  selector: 'fs-commande',
  imports: [ReactiveFormsModule, RouterLink, Icon, Qty],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './commande.html',
  styleUrl: './commande.scss',
})
export class Commande {
  protected readonly cart = inject(Cart);
  protected readonly site = SITE;
  protected readonly today = todayHours();
  protected readonly modes = ['À emporter', 'Sur place', 'Livraison'];
  protected readonly format = formatPrice;
  protected readonly sent = signal(false);
  protected readonly tried = signal(false);

  protected readonly form = inject(FormBuilder).nonNullable.group({
    mode: ['À emporter'],
    nom: ['', [Validators.required, Validators.pattern(/\S/)]],
    telephone: ['', [Validators.required, Validators.pattern(/^[+\d\s().-]{8,}$/)]],
    adresse: [''],
    heure: [''],
    precisions: [''],
  });

  protected get livraison(): boolean {
    return this.form.controls.mode.value === 'Livraison';
  }

  protected invalid(name: 'nom' | 'telephone' | 'adresse'): boolean {
    if (!this.tried()) return false;
    return name === 'adresse' ? this.livraison && !this.form.controls.adresse.value.trim() : this.form.controls[name].invalid;
  }

  /** Pas de serveur : la commande part au restaurant par WhatsApp, déjà rédigée. */
  protected submit() {
    this.tried.set(true);
    if (!this.cart.count() || this.invalid('nom') || this.invalid('telephone') || this.invalid('adresse')) return;
    const v = this.form.getRawValue();
    const text = [
      'Bonjour FoodSquare ! Je souhaite commander :',
      ...this.cart.lines().map((l) => `- ${l.qty} x ${l.name} (${l.price} F)`),
      `Total : ${this.cart.totalLabel()}${this.livraison ? ' (hors livraison)' : ''}`,
      '',
      `Mode : ${v.mode}`,
      `Nom : ${v.nom.trim()}`,
      `Téléphone : ${v.telephone.trim()}`,
      ...(this.livraison ? [`Adresse : ${v.adresse.trim()}`] : []),
      ...(v.heure ? [`Heure souhaitée : ${v.heure}`] : []),
      ...(v.precisions.trim() ? [`Précisions : ${v.precisions.trim()}`] : []),
    ].join('\n');
    window.open(whatsappLink(text), '_blank', 'noopener');
    this.sent.set(true);
  }
}
