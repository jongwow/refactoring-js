import {Invoice, Play, Plays, Performance} from "./types";

export default function statement(invoice: Invoice, plays: Plays) {
    let totalAmount = 0;
    let volumeCredits = 0;
    let result = `청구 내역 (고객명: ${invoice.customer})\n`;
    const format = new Intl.NumberFormat("en-US", {
        style: "currency", currency: "USD", minimumFractionDigits: 2
    }).format;

    for (let perf of invoice.performances) {
        volumeCredits += volumeCreditFor(perf)

        result += `${playFor(perf).name}: ${format(amountFor(perf) / 100)} (${perf.audience} 석)\n`;
        totalAmount += amountFor(perf);
    }
    result += `총액 ${format(totalAmount / 100)}\n`;
    result += `적립 포인트: ${volumeCredits}점\n`;
    return result;

    function volumeCreditFor(perf: Performance): number {
        let volumeCredit = 0;
        volumeCredit += Math.max(perf.audience - 30, 0);
        if ("comedy" === playFor(perf).type) {
            volumeCredit += Math.floor(perf.audience / 5);
        }
        return volumeCredit
    }

    function amountFor(perf: Performance): number {
        let thisAmount = 0;
        switch (playFor(perf).type) {
            case "tragedy":
                thisAmount = 40000;
                if (perf.audience > 30) {
                    thisAmount += 1000 * (perf.audience - 30);
                }
                break;
            case "comedy":
                thisAmount = 30000;
                if (perf.audience > 20) {
                    thisAmount += 10000 + 500 * (perf.audience - 20);
                }
                thisAmount += 300 * perf.audience;
                break;
            default:
                throw new Error(`known genre: ${playFor(perf).type}`);
        }
        return thisAmount;
    }

    function playFor(perf: Performance): Play {
        return plays[perf.playID]
    }
}