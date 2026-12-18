import os
import re
import uuid
from django.conf import settings
import matplotlib.pyplot as plt


def save_plot(ticker, plot_type):
    safe_ticker = re.sub(r"[^A-Za-z0-9]", "_", ticker)[:20]
    plot_img_path = f'{safe_ticker}_{plot_type}_{uuid.uuid4().hex}.png'
    image_path = os.path.join(settings.MEDIA_ROOT, plot_img_path)
    os.makedirs(settings.MEDIA_ROOT, exist_ok=True)
    plt.savefig(image_path)
    plt.close()
    image_url = settings.MEDIA_URL + plot_img_path
    return image_url