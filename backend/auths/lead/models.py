from django.db import models


class Lead(models.Model):
    PROJECT_TYPE_CHOICES = [
        ("venture", "Venture"),
        ("real_estate", "Real Estate Project"),
    ]

    TURNOVER_CHOICES = [
        ("Range_below_10Cr", "<₹10Cr"),
        ("Range_10Cr_25Cr", "₹10–25Cr"),
        ("Range_25Cr_50Cr", "₹25–50Cr"),
        ("Range_50Cr_100Cr", "₹50–100Cr"),
        ("Range_above_100Cr", "₹100Cr+"),
    ]

    ASSET_VALUE_CHOICES = [
        ("Range_below_10Cr", "<₹10Cr"),
        ("Range_10Cr_25Cr", "₹10–25Cr"),
        ("Range_25Cr_50Cr", "₹25–50Cr"),
        ("Range_50Cr_100Cr", "₹50–100Cr"),
        ("Range_above_100Cr", "₹100Cr+"),
    ]

    STATUS_CHOICES = [
        ("active", "Active"),
        ("stalled", "Stalled"),
        ("under_stress", "Under stress"),
        ("litigation", "Litigation stage"),
        ("debt_pressure", "Debt pressure"),
        ("investor_pressure", "Investor pressure"),
    ]

    full_name = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    company_name = models.CharField(max_length=150)
    email = models.EmailField()
    phone_whatsapp = models.CharField(max_length=20)
    location = models.CharField(max_length=150)  
    project_type = models.CharField(max_length=20, choices=PROJECT_TYPE_CHOICES)
    project_details = models.TextField()
    current_status = models.CharField(max_length=30, choices=STATUS_CHOICES)
    venture_turnover = models.CharField(
        max_length=20, choices=TURNOVER_CHOICES, null=True, blank=True
    )
    asset_value = models.CharField(
        max_length=20, choices=ASSET_VALUE_CHOICES, null=True, blank=True
    )
    crisis_needs = models.JSONField(default=list)
    need_from_talrop = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name
