/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { RichText, useBlockProps } from '@wordpress/block-editor'
import { DonationBlockAttributes, Bank } from '@defs/DonationBlockAttributes'
import React, { ReactSVGElement } from 'react'
import { IconCreditCard, IconPayPay, IconPayPal, IconApplePay } from '@components/Icons'
import safelyParseURL from '../lib/safelyParseURL'

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */

const cardLabels: Record<CreditCardType, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  "american express": "American Express",
  jcb: "JCB"
}

function DonationSectionBlock({ children, className='', ...props }: React.HTMLAttributes<HTMLDivElement>) {
	const blockClassNames = [`donation__sectionBlock`, className].filter(Boolean).join(' ')
	return (
		<div className={blockClassNames} {...props}>
			{children}
		</div>
	)
}

function SectionTitle({ children }: { children?: React.ReactNode }) {
	return (
		<h4 className='donation__sectionTitle'>{children}</h4>
	)	
}

function BankWrapper({ children }: { children?: React.ReactNode }) {
	return (
		<div className="wrapper__bankList">
			<div className='donation__bankList'>			
				{ children }
			</div>
		</div>		
	)
}

function BankItem({ bank }: { bank: Bank }) {
	if( !bank.enableBank ) return null

	return (
		<div className='donation__bankItem'>
			{ bank.bankName && <h4 className="bankItem__title">{ bank.bankName }</h4> }							
			<div className="bankItem__content">
				{ bank.accountName && <div>{ bank.accountName }</div> }
				{ bank.accountNumber && <div>{ bank.accountNumber }</div> }
				{ bank.bankAddress && <div>{ bank.bankAddress }</div> }
				{ bank.iban && <div>{ bank.iban }</div> }
				{ bank.swiftCode && <div>{ bank.swiftCode }</div> }
			</div>
		</div>
	)
}


function DigitalPaymentButton(
{link, className='', children, ...props}:
{link: string} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {

	//TODO: create error component to return
	const parsedURL = safelyParseURL(link)
	if( !parsedURL.ok ) {
		return <div>{parsedURL.error} {link}</div>
	}

	return (
		<a href={parsedURL.value.href} {...props}>
			{ children }
		</a>
	)
}

export default function Save({ attributes }: {attributes: DonationBlockAttributes}) {
	
	const donationEnabled = {
		creditCard: attributes.enableCreditCard,
		digitalWallet: attributes.enablePayPay || attributes.enablePayPal || attributes.enableApplePay,
		banking: attributes.accountsBank?.some( bank => bank.enableBank )
	}

	return (
		<div { ...useBlockProps.save({ className: 'donation__wrapper' }) }>
			<RichText.Content 
			 	tagName="h3"
				className='donation__projectName'
				value={attributes.projectName ? attributes.projectName : 'Make a One-Time Donation'}
			/>

			{
				donationEnabled.creditCard &&
				<DonationSectionBlock className='wrapper__creditCardList'>
					<SectionTitle>■ Credit Card Donations</SectionTitle>
					{
					attributes.acceptedCreditCards?.some(Boolean) &&
					<a className='donation__creditCardButton' href="www.google.com">
						{
						attributes.acceptedCreditCards.map((creditCard) => {
							// TODO: extract cardLabels out to a separate Types
							if (creditCard.toLowerCase() in cardLabels) {
							const typedCard = creditCard.toLowerCase() as CreditCardType;
								return (
									<div key={typedCard} className='icon__creditCard'>
										<IconCreditCard name={typedCard} />
									</div>
								)
							}
							return null;
						})
						}
					</a>
				}
			</DonationSectionBlock>
			}			
					
			{ donationEnabled.digitalWallet && (
			<DonationSectionBlock className=''>
				<SectionTitle>■ Digital Wallet Donations</SectionTitle>				
				<div className='donation__digitalPaymentList'>
					{
						attributes.enablePayPay && 
						<DigitalPaymentButton link={attributes.accountPayPay}>
							<IconPayPay className='donation__digitalPaymentItem'/>
						</DigitalPaymentButton>
					}
					{
						attributes.enablePayPal && 
						<DigitalPaymentButton link={attributes.accountPayPal}>
							<IconPayPal className='donation__digitalPaymentItem'/>
						</DigitalPaymentButton>
					}
					{
						attributes.enableApplePay && 
						<DigitalPaymentButton link={attributes.accountApplePay}>
							<IconApplePay className='donation__digitalPaymentItem'/>
						</DigitalPaymentButton>
					}
				</div>
			</DonationSectionBlock>			
			)}

			{
			donationEnabled.banking &&	
			<DonationSectionBlock>
			
				<details className='donation__sectionCollapsible' open>
				<summary className="donation__sectionTitle--clickable"><SectionTitle>■ Bank Transfer / Wire Donation</SectionTitle></summary>
				<BankWrapper>
					{
					// filters out unselected banks from rendering from accountsBank list
					attributes.accountsBank.filter(( bank ) => bank.enableBank ).map(( bank ) => (						
						<BankItem key={ bank.bankName } bank={ bank }/>	
					))
					}
					
				</BankWrapper>
				</details>			
			</DonationSectionBlock>	
			}			
			
		</div>
	)
}
