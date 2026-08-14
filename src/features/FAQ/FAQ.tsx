'use client';

import { useState } from 'react';
import { FAQStyle } from './FAQStyle';
import { allFaqsData, FAQCategories } from './data';

const FAQ = () => {
	const [activeCategory, setActiveCategory] = useState('All');
	const [searchQuery, setSearchQuery] = useState('');
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const filteredFaqs = allFaqsData.filter((faq) => {
		const matchesCategory =
			activeCategory === 'All' || faq.category === activeCategory;
		const matchesSearch =
			faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
			faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesCategory && matchesSearch;
	});

	const toggleFAQ = (index: number) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<FAQStyle>
			<header className="hero-section">
				<h1 className="hero-title">Help & Knowledge Base</h1>
				<p className="hero-subtitle">
					Find detailed answers to questions about our engineering, surveying,
					and management operations.
				</p>

				<div className="search-box">
					<input
						type="text"
						placeholder="Search questions or keywords..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
					/>
				</div>
			</header>

			<div className="container">
				<div className="category-tabs">
					{FAQCategories.map((cat) => (
						<button
							key={cat}
							className={`tab-btn ${activeCategory === cat ? 'active' : ''}`}
							onClick={() => {
								setActiveCategory(cat);
								setOpenIndex(null);
							}}
						>
							{cat}
						</button>
					))}
				</div>

				<div className="faq-list">
					{filteredFaqs.length > 0 ? (
						filteredFaqs.map((faq, index) => (
							<div
								key={index}
								className={`faq-card ${openIndex === index ? 'expanded' : ''}`}
								onClick={() => toggleFAQ(index)}
							>
								<div className="card-header">
									<span className="category-tag">{faq.category}</span>
									<h3>{faq.question}</h3>
									<span className="toggle-icon">
										{openIndex === index ? '▲' : '▼'}
									</span>
								</div>
								{openIndex === index && (
									<div className="card-body">
										<p>{faq.answer}</p>
									</div>
								)}
							</div>
						))
					) : (
						<div className="no-results">
							<p>
								No questions matched your search query. Please try another term
								or reach out directly.
							</p>
						</div>
					)}
				</div>

				<div className="contact-cta">
					<h3>Still have unanswered questions?</h3>
					<p>
						Our team of engineering and project management experts is ready to
						assist you.
					</p>
					<a href="tel:08063052229" className="cta-btn">
						Call Us Today
					</a>
				</div>
			</div>
		</FAQStyle>
	);
};

export default FAQ;
