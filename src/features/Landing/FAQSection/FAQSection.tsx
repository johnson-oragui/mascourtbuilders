'use client';

import { useState } from 'react';
import { FAQSectionStyle } from './FAQSectionStyle';
import { landingFaqs } from './data';

export const FAQSection = () => {
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const toggleFAQ = (index: number) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<FAQSectionStyle>
			<div className="section-header">
				<h2 className="section-title">Frequently Asked Questions</h2>
				<p className="section-subtitle">
					Quick answers to common questions about our services and process.
				</p>
			</div>

			<div className="faq-accordion">
				{landingFaqs.map((faq, index) => (
					<div
						key={index}
						className={`faq-item ${openIndex === index ? 'open' : ''}`}
						onClick={() => toggleFAQ(index)}
					>
						<div className="faq-question">
							<span>{faq.question}</span>
							<span className="faq-icon">
								{openIndex === index ? '−' : '+'}
							</span>
						</div>
						{openIndex === index && (
							<div className="faq-answer">
								<p>{faq.answer}</p>
							</div>
						)}
					</div>
				))}
			</div>
		</FAQSectionStyle>
	);
};
